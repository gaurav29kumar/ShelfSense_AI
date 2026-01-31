
export interface Product {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  optimalStock: number;
  expiryDate: string;
  price: number;
  pickCount: number; // Number of times picked up (intent)
  returnCount: number; // Number of times returned to shelf
  salesCount: number;
  status: 'Healthy' | 'Low Stock' | 'Expiring Soon' | 'Overstock';
}

export interface DetectionEvent {
  id: string;
  timestamp: number;
  type: 'pick' | 'return' | 'presence';
  productId?: string;
  confidence: number;
  box: { x: number, y: number, w: number, h: number };
}

export interface AnalyticsSummary {
  totalWastePrevented: number;
  predictedSalesGrowth: number;
  activeCams: number;
  criticalAlerts: number;
}
