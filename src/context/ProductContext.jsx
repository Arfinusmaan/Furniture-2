import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockProducts, mockCategories, mockReviews } from '../data/mockData';

const ProductContext = createContext();

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(mockProducts);
  const [categories, setCategories] = useState(mockCategories);
  const [reviews, setReviews] = useState(mockReviews);

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setProducts(prev => [...prev, newProduct]);
  };

  const updateProduct = (productId, updatedProduct) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === productId ? { ...product, ...updatedProduct } : product
      )
    );
  };

  const deleteProduct = (productId) => {
    setProducts(prev => prev.filter(product => product.id !== productId));
  };

  const addCategory = (category) => {
    const newCategory = {
      ...category,
      id: Date.now().toString()
    };
    setCategories(prev => [...prev, newCategory]);
  };

  const updateCategory = (categoryId, updatedCategory) => {
    setCategories(prev =>
      prev.map(category =>
        category.id === categoryId ? { ...category, ...updatedCategory } : category
      )
    );
  };

  const deleteCategory = (categoryId) => {
    setCategories(prev => prev.filter(category => category.id !== categoryId));
    // Also remove products in this category
    setProducts(prev => prev.filter(product => product.categoryId !== categoryId));
  };

  const addReview = (productId, review) => {
    const newReview = {
      ...review,
      id: Date.now().toString(),
      productId,
      createdAt: new Date().toISOString()
    };
    setReviews(prev => [...prev, newReview]);
  };

  const getProductsByCategory = (categoryId) => {
    return products.filter(product => product.categoryId === categoryId);
  };

  const getProductReviews = (productId) => {
    return reviews.filter(review => review.productId === productId);
  };

  const searchProducts = (query) => {
    if (!query.trim()) return products;
    const searchTerm = query.toLowerCase();
    return products.filter(product =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm)
    );
  };

  const value = {
    products,
    categories,
    reviews,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    updateCategory,
    deleteCategory,
    addReview,
    getProductsByCategory,
    getProductReviews,
    searchProducts
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};