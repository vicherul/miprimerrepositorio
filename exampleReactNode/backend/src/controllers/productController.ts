import { Request, Response } from 'express';
import { products } from '../data/products';
import { CreateProductDto, UpdateProductDto, Product } from '../types/Product';

// GET /api/products - Obtener todos los productos
export const getAllProducts = (req: Request, res: Response): void => {
  try {
    res.json({
      success: true,
      data: products,
      count: products.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener productos',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// GET /api/products/:id - Obtener un producto por ID
export const getProductById = (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    const product = products.find(p => p.id === id);

    if (!product) {
      res.status(404).json({
        success: false,
        message: `Producto con ID ${id} no encontrado`
      });
      return;
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener el producto',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// POST /api/products - Crear un nuevo producto
export const createProduct = (req: Request, res: Response): void => {
  try {
    const productData: CreateProductDto = req.body;

    // Validación básica
    if (!productData.name || !productData.price || productData.stock === undefined) {
      res.status(400).json({
        success: false,
        message: 'Faltan campos requeridos: name, price, stock'
      });
      return;
    }

    const newProduct: Product = {
      id: (products.length + 1).toString(),
      ...productData,
      createdAt: new Date()
    };

    products.push(newProduct);

    res.status(201).json({
      success: true,
      message: 'Producto creado exitosamente',
      data: newProduct
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al crear el producto',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// PUT /api/products/:id - Actualizar un producto
export const updateProduct = (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    const updates: UpdateProductDto = req.body;

    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
      res.status(404).json({
        success: false,
        message: `Producto con ID ${id} no encontrado`
      });
      return;
    }

    products[productIndex] = {
      ...products[productIndex],
      ...updates
    };

    res.json({
      success: true,
      message: 'Producto actualizado exitosamente',
      data: products[productIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al actualizar el producto',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// DELETE /api/products/:id - Eliminar un producto
export const deleteProduct = (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
      res.status(404).json({
        success: false,
        message: `Producto con ID ${id} no encontrado`
      });
      return;
    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    res.json({
      success: true,
      message: 'Producto eliminado exitosamente',
      data: deletedProduct
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el producto',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// GET /api/products/category/:category - Obtener productos por categoría
export const getProductsByCategory = (req: Request, res: Response): void => {
  try {
    const { category } = req.params;
    const filteredProducts = products.filter(
      p => p.category.toLowerCase() === category.toLowerCase()
    );

    res.json({
      success: true,
      data: filteredProducts,
      count: filteredProducts.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener productos por categoría',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};
