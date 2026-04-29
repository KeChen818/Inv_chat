// ── Inventory Types ──────────────────────────────────────────────────────────

export type StockStatus = 'Healthy' | 'Low' | 'Critical';

export interface InventoryItem {
  sku: string;
  name: string;
  category: string;
  stock: number;
  reorder: number;
  value: number;
  status: StockStatus;
  unit?: string;
  supplier?: string;
  lastUpdated?: string;
}

export interface EntityData {
  divisions: string[];
  items: InventoryItem[];
  currency?: string;
  lastSync?: string;
}

export type InventoryDataMap = Record<string, EntityData>;

// ── Chat Types ───────────────────────────────────────────────────────────────

export type MessageRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  streaming?: boolean;
  timestamp: Date;
  entity?: string;
}

// ── UI Types ─────────────────────────────────────────────────────────────────

export type ActiveTab = 'chat' | 'data' | 'analytics';

export interface FilterState {
  search: string;
  status: StockStatus | 'All';
  category: string;
  sortBy: keyof InventoryItem;
  sortDir: 'asc' | 'desc';
}
