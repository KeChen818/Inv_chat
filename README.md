# ⬡ INVEX — Inventory Intelligence

> AI-powered inventory chatbot for business divisions and legal entities, built with React 18, TypeScript, and the Anthropic API.

![INVEX Screenshot](./docs/screenshot.png)

## Features

- **AI Chat** — Ask natural language questions about any entity's inventory. Powered by Claude via the Anthropic API with real-time streaming responses.
- **Data Table** — Searchable, filterable, sortable inventory table with CSV export.
- **Analytics Dashboard** — KPI cards, value-by-category bar charts, status distribution donut, top items by value, and reorder alerts.
- **Multi-entity** — Switch between All Entities, APAC Retail, EMEA Wholesale, NA Direct, and LATAM Dist. Each entity has its own scoped data context and chat history.
- **Persistent API Key** — API key stored in `localStorage`; set it once via the ⚙ settings modal.

## Tech Stack

| Layer | Choice |
|---|---|
| UI Framework | React 18 + TypeScript |
| Build Tool | Vite 5 |
| LLM Backend | Anthropic API (`claude-sonnet-4-20250514`) |
| Streaming | Server-Sent Events (SSE) |
| Styling | Inline styles + CSS variables |
| Fonts | Space Grotesk · DM Sans · IBM Plex Mono |

## Getting Started

### Prerequisites

- Node.js ≥ 18
- An [Anthropic API key](https://console.anthropic.com/)

### Install & Run

```bash
# 1. Clone the repo
git clone https://github.com/your-username/invex.git
cd invex

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Set Your API Key

Click the **⚙** icon in the top-right corner and paste your Anthropic API key. It's stored in `localStorage` — never sent anywhere except Anthropic's API.

## Project Structure

```
src/
├── components/
│   ├── AnalyticsPanel.tsx   # KPI cards, charts, reorder alerts
│   ├── ChatPanel.tsx        # Chat UI + suggestion chips
│   ├── InventoryTable.tsx   # Filterable/sortable table + CSV export
│   ├── Message.tsx          # Individual chat bubble with copy button
│   ├── Sidebar.tsx          # Entity selector + snapshot widget
│   └── StatusBadge.tsx      # Healthy / Low / Critical badge
├── data/
│   └── inventory.ts         # Dummy data — replace with your API
├── hooks/
│   └── useChat.ts           # Streaming chat state management
├── lib/
│   └── api.ts               # Anthropic API + system prompt builder
├── types/
│   └── index.ts             # Shared TypeScript interfaces
├── App.tsx                  # Root layout + settings modal
├── main.tsx                 # React entry point
└── styles.css               # Global styles + animations
```

## Replacing Dummy Data

The app currently uses static dummy data in `src/data/inventory.ts`. To connect real data:

1. Replace the `INVENTORY_DATA` constant with an async fetch from your backend.
2. Update the `InventoryDataMap` type in `src/types/index.ts` if your schema differs.
3. The `buildSystemPrompt` function in `src/lib/api.ts` automatically builds the LLM context from whatever data you provide.

Example:

```ts
// src/data/inventory.ts
export async function fetchInventoryData(entity: string): Promise<EntityData> {
  const res = await fetch(`/api/inventory?entity=${encodeURIComponent(entity)}`);
  return res.json();
}
```

## Roadmap

- [ ] QoQ (quarter-over-quarter) change analysis
- [ ] Backend proxy route to hide the API key
- [ ] LangChain.js SQL Agent for live database queries
- [ ] Persistent chat history (IndexedDB)
- [ ] Multi-language support
- [ ] Exportable analytics PDF report

## License

MIT © 2025 Your Name
