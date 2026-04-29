import type { InventoryDataMap } from '@/types';

export const INVENTORY_DATA: InventoryDataMap = {
  'All Entities': {
    divisions: ['APAC Retail', 'EMEA Wholesale', 'NA Direct', 'LATAM Dist.'],
    currency: 'USD',
    lastSync: '2025-04-28T08:00:00Z',
    items: [
      { sku: 'SKU-001', name: 'Industrial Pump A3',    category: 'Machinery',     stock: 142, reorder: 50,  value: 284000, status: 'Healthy',  unit: 'unit',  supplier: 'PumpCo Ltd',      lastUpdated: '2025-04-27' },
      { sku: 'SKU-002', name: 'Control Valve V12',     category: 'Components',    stock: 23,  reorder: 40,  value: 11500,  status: 'Low',      unit: 'unit',  supplier: 'ValveTech',       lastUpdated: '2025-04-26' },
      { sku: 'SKU-003', name: 'Steel Pipe 40mm',       category: 'Raw Material',  stock: 890, reorder: 200, value: 44500,  status: 'Healthy',  unit: 'meter', supplier: 'SteelWorks Inc',  lastUpdated: '2025-04-28' },
      { sku: 'SKU-004', name: 'Motor Unit M7',         category: 'Machinery',     stock: 8,   reorder: 20,  value: 96000,  status: 'Critical', unit: 'unit',  supplier: 'MotorPro',        lastUpdated: '2025-04-25' },
      { sku: 'SKU-005', name: 'Bearing Set B4',        category: 'Components',    stock: 560, reorder: 100, value: 28000,  status: 'Healthy',  unit: 'set',   supplier: 'BearingWorld',    lastUpdated: '2025-04-28' },
      { sku: 'SKU-006', name: 'Hydraulic Fluid 5L',    category: 'Consumables',   stock: 310, reorder: 150, value: 9300,   status: 'Healthy',  unit: 'litre', supplier: 'FluidSystems',    lastUpdated: '2025-04-27' },
      { sku: 'SKU-007', name: 'Circuit Breaker CB20',  category: 'Electrical',    stock: 15,  reorder: 30,  value: 7500,   status: 'Low',      unit: 'unit',  supplier: 'ElectroParts',    lastUpdated: '2025-04-24' },
      { sku: 'SKU-008', name: 'Conveyor Belt 10m',     category: 'Machinery',     stock: 34,  reorder: 10,  value: 51000,  status: 'Healthy',  unit: 'unit',  supplier: 'BeltTech',        lastUpdated: '2025-04-26' },
      { sku: 'SKU-009', name: 'Safety Gloves L',       category: 'Consumables',   stock: 920, reorder: 300, value: 4600,   status: 'Healthy',  unit: 'pair',  supplier: 'SafeGear',        lastUpdated: '2025-04-28' },
      { sku: 'SKU-010', name: 'Pressure Gauge PG5',    category: 'Instrumentation', stock: 6, reorder: 20,  value: 1800,   status: 'Critical', unit: 'unit',  supplier: 'GaugeMetrics',    lastUpdated: '2025-04-22' },
    ],
  },

  'APAC Retail': {
    divisions: ['APAC Retail'],
    currency: 'USD',
    lastSync: '2025-04-28T06:00:00Z',
    items: [
      { sku: 'SKU-001', name: 'Industrial Pump A3',    category: 'Machinery',     stock: 45,  reorder: 20,  value: 90000,  status: 'Healthy',  unit: 'unit',  supplier: 'PumpCo Ltd',     lastUpdated: '2025-04-27' },
      { sku: 'SKU-004', name: 'Motor Unit M7',         category: 'Machinery',     stock: 3,   reorder: 10,  value: 36000,  status: 'Critical', unit: 'unit',  supplier: 'MotorPro',       lastUpdated: '2025-04-25' },
      { sku: 'SKU-005', name: 'Bearing Set B4',        category: 'Components',    stock: 210, reorder: 50,  value: 10500,  status: 'Healthy',  unit: 'set',   supplier: 'BearingWorld',   lastUpdated: '2025-04-28' },
      { sku: 'SKU-009', name: 'Safety Gloves L',       category: 'Consumables',   stock: 400, reorder: 100, value: 2000,   status: 'Healthy',  unit: 'pair',  supplier: 'SafeGear',       lastUpdated: '2025-04-28' },
      { sku: 'SKU-010', name: 'Pressure Gauge PG5',    category: 'Instrumentation', stock: 2, reorder: 8,   value: 600,    status: 'Critical', unit: 'unit',  supplier: 'GaugeMetrics',   lastUpdated: '2025-04-22' },
    ],
  },

  'EMEA Wholesale': {
    divisions: ['EMEA Wholesale'],
    currency: 'USD',
    lastSync: '2025-04-28T07:00:00Z',
    items: [
      { sku: 'SKU-002', name: 'Control Valve V12',     category: 'Components',    stock: 10,  reorder: 20,  value: 5000,   status: 'Low',      unit: 'unit',  supplier: 'ValveTech',      lastUpdated: '2025-04-26' },
      { sku: 'SKU-003', name: 'Steel Pipe 40mm',       category: 'Raw Material',  stock: 420, reorder: 100, value: 21000,  status: 'Healthy',  unit: 'meter', supplier: 'SteelWorks Inc', lastUpdated: '2025-04-28' },
      { sku: 'SKU-006', name: 'Hydraulic Fluid 5L',    category: 'Consumables',   stock: 180, reorder: 80,  value: 5400,   status: 'Healthy',  unit: 'litre', supplier: 'FluidSystems',   lastUpdated: '2025-04-27' },
      { sku: 'SKU-007', name: 'Circuit Breaker CB20',  category: 'Electrical',    stock: 8,   reorder: 15,  value: 4000,   status: 'Low',      unit: 'unit',  supplier: 'ElectroParts',   lastUpdated: '2025-04-24' },
      { sku: 'SKU-008', name: 'Conveyor Belt 10m',     category: 'Machinery',     stock: 18,  reorder: 5,   value: 27000,  status: 'Healthy',  unit: 'unit',  supplier: 'BeltTech',       lastUpdated: '2025-04-26' },
    ],
  },

  'NA Direct': {
    divisions: ['NA Direct'],
    currency: 'USD',
    lastSync: '2025-04-28T05:00:00Z',
    items: [
      { sku: 'SKU-001', name: 'Industrial Pump A3',    category: 'Machinery',     stock: 62,  reorder: 20,  value: 124000, status: 'Healthy',  unit: 'unit',  supplier: 'PumpCo Ltd',     lastUpdated: '2025-04-27' },
      { sku: 'SKU-002', name: 'Control Valve V12',     category: 'Components',    stock: 8,   reorder: 15,  value: 4000,   status: 'Low',      unit: 'unit',  supplier: 'ValveTech',      lastUpdated: '2025-04-26' },
      { sku: 'SKU-003', name: 'Steel Pipe 40mm',       category: 'Raw Material',  stock: 310, reorder: 80,  value: 15500,  status: 'Healthy',  unit: 'meter', supplier: 'SteelWorks Inc', lastUpdated: '2025-04-28' },
      { sku: 'SKU-004', name: 'Motor Unit M7',         category: 'Machinery',     stock: 4,   reorder: 8,   value: 48000,  status: 'Critical', unit: 'unit',  supplier: 'MotorPro',       lastUpdated: '2025-04-25' },
      { sku: 'SKU-008', name: 'Conveyor Belt 10m',     category: 'Machinery',     stock: 12,  reorder: 4,   value: 18000,  status: 'Healthy',  unit: 'unit',  supplier: 'BeltTech',       lastUpdated: '2025-04-26' },
    ],
  },

  'LATAM Dist.': {
    divisions: ['LATAM Dist.'],
    currency: 'USD',
    lastSync: '2025-04-28T09:00:00Z',
    items: [
      { sku: 'SKU-003', name: 'Steel Pipe 40mm',       category: 'Raw Material',  stock: 160, reorder: 20,  value: 8000,   status: 'Healthy',  unit: 'meter', supplier: 'SteelWorks Inc', lastUpdated: '2025-04-28' },
      { sku: 'SKU-005', name: 'Bearing Set B4',        category: 'Components',    stock: 350, reorder: 50,  value: 17500,  status: 'Healthy',  unit: 'set',   supplier: 'BearingWorld',   lastUpdated: '2025-04-28' },
      { sku: 'SKU-006', name: 'Hydraulic Fluid 5L',    category: 'Consumables',   stock: 130, reorder: 70,  value: 3900,   status: 'Healthy',  unit: 'litre', supplier: 'FluidSystems',   lastUpdated: '2025-04-27' },
      { sku: 'SKU-009', name: 'Safety Gloves L',       category: 'Consumables',   stock: 520, reorder: 200, value: 2600,   status: 'Healthy',  unit: 'pair',  supplier: 'SafeGear',       lastUpdated: '2025-04-28' },
    ],
  },
};

export const ENTITY_KEYS = Object.keys(INVENTORY_DATA);
