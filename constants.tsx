
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Organic Whole Milk 1L',
    category: 'Dairy',
    currentStock: 12,
    optimalStock: 25,
    expiryDate: new Date(Date.now() + 172800000).toISOString(), // 2 days
    price: 3.49,
    pickCount: 45,
    returnCount: 12,
    salesCount: 33,
    status: 'Expiring Soon'
  },
  {
    id: 'p2',
    name: 'Gluten-Free Oats 500g',
    category: 'Pantry',
    currentStock: 4,
    optimalStock: 15,
    expiryDate: '2025-08-12',
    price: 5.99,
    pickCount: 89,
    returnCount: 5,
    salesCount: 84,
    status: 'Low Stock'
  },
  {
    id: 'p3',
    name: 'Avocado Hass (Pack of 2)',
    category: 'Produce',
    currentStock: 40,
    optimalStock: 20,
    expiryDate: new Date(Date.now() + 345600000).toISOString(), // 4 days
    price: 4.50,
    pickCount: 120,
    returnCount: 85,
    salesCount: 35,
    status: 'Overstock'
  },
  {
    id: 'p4',
    name: 'Greek Yogurt 500g',
    category: 'Dairy',
    currentStock: 18,
    optimalStock: 20,
    expiryDate: '2025-04-15',
    price: 2.99,
    pickCount: 62,
    returnCount: 8,
    salesCount: 54,
    status: 'Healthy'
  },
  {
    id: 'p5',
    name: 'Artisanal Sourdough Bread',
    category: 'Bakery',
    currentStock: 8,
    optimalStock: 12,
    expiryDate: new Date(Date.now() + 86400000).toISOString(), // 1 day
    price: 6.50,
    pickCount: 34,
    returnCount: 2,
    salesCount: 32,
    status: 'Expiring Soon'
  }
];
