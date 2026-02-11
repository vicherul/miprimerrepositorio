import { Product, ApiResponse } from '../types/Product';

const API_BASE_URL = 'http://localhost:5001/api';

export const productService = {
  // Obtener todos los productos
  async getAllProducts(): Promise<Product[]> {
    const response = await fetch(`${API_BASE_URL}/products`);
    const data: ApiResponse<Product[]> = await response.json();
    
    if (!data.success || !data.data) {
      throw new Error(data.message || 'Error al obtener productos');
    }
    
    return data.data;
  },

  // Obtener un producto por ID
  async getProductById(id: string): Promise<Product> {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    const data: ApiResponse<Product> = await response.json();
    
    if (!data.success || !data.data) {
      throw new Error(data.message || 'Error al obtener el producto');
    }
    
    return data.data;
  },

  // Crear un nuevo producto
  async createProduct(product: Omit<Product, 'id' | 'createdAt'>): Promise<Product> {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product),
    });
    
    const data: ApiResponse<Product> = await response.json();
    
    if (!data.success || !data.data) {
      throw new Error(data.message || 'Error al crear el producto');
    }
    
    return data.data;
  },

  // Actualizar un producto
  async updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    });
    
    const data: ApiResponse<Product> = await response.json();
    
    if (!data.success || !data.data) {
      throw new Error(data.message || 'Error al actualizar el producto');
    }
    
    return data.data;
  },

  // Eliminar un producto
  async deleteProduct(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
    });
    
    const data: ApiResponse<Product> = await response.json();
    
    if (!data.success) {
      throw new Error(data.message || 'Error al eliminar el producto');
    }
  },

  // Obtener productos por categoría
  async getProductsByCategory(category: string): Promise<Product[]> {
    const response = await fetch(`${API_BASE_URL}/products/category/${category}`);
    const data: ApiResponse<Product[]> = await response.json();
    
    if (!data.success || !data.data) {
      throw new Error(data.message || 'Error al obtener productos por categoría');
    }
    
    return data.data;
  },
};
