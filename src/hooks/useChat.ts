import { useState, useCallback, useRef } from 'react';
import type { ChatMessage } from '@/types';
import { buildSystemPrompt, streamChatCompletion } from '@/lib/api';
import { INVENTORY_DATA } from '@/data/inventory';

function makeId(): string {
  return Math.random().toString(36).slice(2, 10);
}

interface UseChatOptions {
  entity: string;
  apiKey: string;
}

export function useChat({ entity, apiKey }: UseChatOptions) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef(false);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || loading) return;
      if (!apiKey.trim()) {
        setError('Please enter your Anthropic API key in the settings panel.');
        return;
      }

      setError(null);
      abortRef.current = false;

      const userMsg: ChatMessage = {
        id: makeId(),
        role: 'user',
        content: text.trim(),
        timestamp: new Date(),
        entity,
      };

      const outgoing = [...messages, userMsg];
      setMessages(outgoing);
      setLoading(true);

      const assistantId = makeId();
      const assistantMsg: ChatMessage = {
        id: assistantId,
        role: 'assistant',
        content: '',
        streaming: true,
        timestamp: new Date(),
        entity,
      };
      setMessages(prev => [...prev, assistantMsg]);

      try {
        const data = INVENTORY_DATA[entity];
        const system = buildSystemPrompt(entity, data);
        let full = '';

        for await (const chunk of streamChatCompletion(outgoing, system, apiKey)) {
          if (abortRef.current) break;
          full += chunk;
          setMessages(prev =>
            prev.map(m => (m.id === assistantId ? { ...m, content: full } : m))
          );
        }

        setMessages(prev =>
          prev.map(m =>
            m.id === assistantId ? { ...m, content: full, streaming: false } : m
          )
        );
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unknown error';
        setError(msg);
        setMessages(prev => prev.filter(m => m.id !== assistantId));
      } finally {
        setLoading(false);
      }
    },
    [messages, loading, entity, apiKey]
  );

  const clearChat = useCallback(() => {
    abortRef.current = true;
    setMessages([]);
    setError(null);
    setLoading(false);
  }, []);

  return { messages, loading, error, sendMessage, clearChat };
}
