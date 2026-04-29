import type { ChatMessage, EntityData } from '@/types';

// ---------------------------------------------------------------------------
// System prompt builder — inject inventory context into every LLM call
// ---------------------------------------------------------------------------
export function buildSystemPrompt(entity: string, data: EntityData): string {
  const totalValue = data.items.reduce((s, i) => s + i.value, 0);
  const critical = data.items.filter(i => i.status === 'Critical');
  const low = data.items.filter(i => i.status === 'Low');
  const categories = [...new Set(data.items.map(i => i.category))];

  const table = data.items
    .map(i =>
      `  • [${i.sku}] ${i.name} | ${i.category} | Stock: ${i.stock}${i.unit ? ' ' + i.unit : ''} ` +
      `(reorder@${i.reorder}) | Value: $${i.value.toLocaleString()} | Status: ${i.status}` +
      (i.supplier ? ` | Supplier: ${i.supplier}` : '') +
      (i.lastUpdated ? ` | Updated: ${i.lastUpdated}` : '')
    )
    .join('\n');

  return `You are INVEX, an expert inventory analyst assistant for a manufacturing company.
You have real-time access to inventory data for the entity: "${entity}".

══ INVENTORY DATA ══════════════════════════════════════════
${table}

══ SUMMARY ═════════════════════════════════════════════════
  Total inventory value : $${totalValue.toLocaleString()}
  Total SKUs            : ${data.items.length}
  Categories            : ${categories.join(', ')}
  Critical stock items  : ${critical.length > 0 ? critical.map(i => `${i.name} (${i.stock} left)`).join(', ') : 'None'}
  Low stock items       : ${low.length > 0 ? low.map(i => `${i.name} (${i.stock} left)`).join(', ') : 'None'}
  Last sync             : ${data.lastSync ?? 'Unknown'}
════════════════════════════════════════════════════════════

INSTRUCTIONS:
- Answer questions using only the data above. Never fabricate numbers.
- Be concise, direct, and use exact figures from the data.
- Proactively mention critical/low items when relevant.
- Format currency with $ and commas. Use bullet points for lists.
- If asked about an entity or SKU not in your data, say it is unavailable.
- Suggest reorder actions for Critical/Low items when appropriate.`;
}

// ---------------------------------------------------------------------------
// Streaming generator — yields text chunks from the Anthropic SSE stream
// ---------------------------------------------------------------------------
export async function* streamChatCompletion(
  messages: ChatMessage[],
  systemPrompt: string,
  apiKey: string
): AsyncGenerator<string> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      stream: true,
      system: systemPrompt,
      messages: messages.map(m => ({ role: m.role, content: m.content })),
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ error: { message: 'Unknown error' } }));
    throw new Error(err?.error?.message ?? `HTTP ${response.status}`);
  }

  const reader = response.body!.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const lines = decoder.decode(value).split('\n').filter(l => l.startsWith('data: '));
    for (const line of lines) {
      try {
        const json = JSON.parse(line.slice(6));
        if (json.type === 'content_block_delta' && json.delta?.text) {
          yield json.delta.text as string;
        }
      } catch {
        // skip malformed SSE lines
      }
    }
  }
}
