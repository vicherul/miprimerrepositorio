import { Product } from '../types/Product';

// Simulación de base de datos en memoria
export let products: Product[] = [
  {
    id: '1',
    name: 'Laptop Dell XPS 13',
    description: 'Laptop ultraportátil con procesador Intel i7, 16GB RAM, 512GB SSD',
    price: 1299.99,
    stock: 15,
    category: 'Electrónica',
    imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500',
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'iPhone 15 Pro',
    description: 'Smartphone Apple con chip A17 Pro, cámara de 48MP',
    price: 999.99,
    stock: 30,
    category: 'Electrónica',
    imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    createdAt: new Date('2024-01-20')
  },
  {
    id: '3',
    name: 'Silla Ergonómica Herman Miller',
    description: 'Silla de oficina con soporte lumbar ajustable',
    price: 449.99,
    stock: 8,
    category: 'Mobiliario',
    imageUrl: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500',
    createdAt: new Date('2024-02-01')
  },
  {
    id: '4',
    name: 'Teclado Mecánico Keychron K2',
    description: 'Teclado mecánico inalámbrico con switches gateron brown',
    price: 89.99,
    stock: 25,
    category: 'Accesorios',
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
    createdAt: new Date('2024-02-10')
  },
  {
    id: '5',
    name: 'Monitor LG UltraWide 34"',
    description: 'Monitor curvo 34 pulgadas, resolución 3440x1440, 144Hz',
    price: 599.99,
    stock: 12,
    category: 'Electrónica',
    imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
    createdAt: new Date('2024-02-15')
  }
];
