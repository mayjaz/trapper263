
import React, { useState, useMemo } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import PageWrapper from '../components/PageWrapper';
import { PRODUCTS } from '../constants';
import type { Product } from '../types';

const categories = ['All', 'Merch', 'Thrift', 'Accessories'];

const ShopPage: React.FC = () => {
  const { category: categoryParam } = useParams<{ category?: string }>();
  const [activeCategory, setActiveCategory] = useState(categoryParam || 'All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') {
      return PRODUCTS;
    }
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);
  
  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);
  };

  return (
    <PageWrapper className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold uppercase tracking-tighter">The Uniform</h1>
        <p className="text-gray-400 mt-2">Gear for the productive hustle.</p>
      </div>

      <div className="flex justify-center space-x-2 md:space-x-4 mb-12">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => handleCategoryClick(cat)}
            className={`px-4 py-2 text-sm md:px-6 md:py-3 md:text-base font-bold uppercase tracking-wider border-2 transition-colors duration-200 ${
              activeCategory === cat
                ? 'bg-brand-primary text-brand-bg border-brand-primary'
                : 'bg-transparent text-white border-brand-accent hover:border-brand-primary hover:text-brand-primary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </PageWrapper>
  );
};

export default ShopPage;
