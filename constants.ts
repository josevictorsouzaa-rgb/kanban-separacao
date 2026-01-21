import { Order, OrderStatus, DeliveryType, User } from './types';

export const MOCK_USER: User = {
  id: '1234',
  name: 'João Silva',
  role: 'Separador de Peças',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5LY_7-8ME0jGUncgRRJVEDfqoqOxWA4xfEbFqxfrUzqEJCsTN3R-PWlBRiTN_TdWRzYVOcCY3YRUy4vP-emmLsR2o_DC2h7jABcJTOFgWzfgMXk9M5b08p2TJqeiLpcXFl4tTVB51lGZPdsZq0dd8rfnH2UUpU4qef_5mwmU1XhslqK6soy3og-7KG-SbiI6mDrHzD09OFxfkwwwz4I-D6oGd-VW1D9sKJe1wn24C07ih5nsbqRZ0KsvLnnBtVR2H2QmNg2kOg1c',
  accessLevel: 'WAREHOUSE'
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-8842',
    customerName: 'Mecânica do João',
    skuDisplay: '45521',
    brand: 'LUK',
    type: DeliveryType.DELIVERY,
    status: OrderStatus.BACKLOG,
    createdAt: '10:00',
    slaLimit: '04:20',
    items: [
       { id: '1', name: 'Kit Embreagem LUK', sku: '45521', quantity: 1, location: 'C-01', stock: 5, status: 'PENDING' }
    ]
  },
  {
    id: 'ORD-8830',
    customerName: 'Mecânica Central',
    skuDisplay: '99312',
    brand: 'NGK',
    type: DeliveryType.DELIVERY,
    status: OrderStatus.PICKING,
    createdAt: '08:42',
    slaLimit: '01:18',
    separatorName: 'Ricardo P.',
    items: [
      { id: '2', name: 'Jogo de Velas', sku: '99312', quantity: 1, location: 'A-12', stock: 10, status: 'FOUND' },
      { id: '3', name: 'Cabos de Vela', sku: '99313', quantity: 1, location: 'A-13', stock: 8, status: 'PENDING' }
    ]
  },
  {
    id: '1234', // For Kiosk Demo
    customerName: 'João Ricardo Almeida',
    skuDisplay: 'BP-992-004',
    brand: 'Bosch',
    type: DeliveryType.PICKUP,
    status: OrderStatus.PICKING,
    createdAt: '11:00',
    slaLimit: '00:45',
    separatorName: 'João Silva',
    items: [
      { id: '10', name: 'Jogo de Pastilhas de Freio - Dianteira', sku: 'BP-992-004', quantity: 2, location: 'Corredor 4, Prateleira B', stock: 14, status: 'FOUND' },
      { id: '11', name: 'Óleo de Motor Sintético 5W-30', sku: 'OIL-530-S-MAX', quantity: 1, location: 'Corredor 12, Prateleira D', stock: 42, status: 'PENDING' },
      { id: '12', name: 'Filtro de Ar - Performance', sku: 'AF-771-P', quantity: 1, location: 'Corredor 1, Prateleira A', stock: 0, status: 'NOT_FOUND' }
    ]
  },
  {
    id: 'ORD-8812',
    customerName: 'Auto Center X',
    skuDisplay: 'AM-202',
    brand: 'Cofap',
    type: DeliveryType.PICKUP,
    status: OrderStatus.DONE,
    createdAt: '09:00',
    slaLimit: '-',
    separatorName: 'Ricardo P.',
    items: []
  },
  {
    id: 'ORD-8821',
    customerName: 'Oficina Rápida',
    skuDisplay: 'BA-990',
    brand: 'Magneti Marelli',
    type: DeliveryType.DELIVERY,
    status: OrderStatus.ISSUE,
    createdAt: '09:30',
    slaLimit: '-',
    separatorName: 'João Silva',
    items: []
  }
];

export const CHART_DATA = [
  { time: '08:00', today: 30, yesterday: 20 },
  { time: '10:00', today: 45, yesterday: 35 },
  { time: '12:00', today: 55, yesterday: 40 },
  { time: '14:00', today: 60, yesterday: 50 },
  { time: '16:00', today: 85, yesterday: 65 },
  { time: '18:00', today: 70, yesterday: 60 },
  { time: '20:00', today: 50, yesterday: 45 },
];