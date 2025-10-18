
import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="group block" style={{ perspective: '1000px' }}>
      <div className="relative border-2 border-brand-accent bg-brand-secondary p-4 transition-transform duration-500 ease-out group-hover:transform group-hover:-translate-y-2 group-hover:shadow-lg group-hover:shadow-brand-primary/20"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(0deg) rotateY(0deg)' }}
        onMouseMove={(e) => {
          const card = e.currentTarget;
          const { left, top, width, height } = card.getBoundingClientRect();
          const x = (e.clientX - left) / width - 0.5;
          const y = (e.clientY - top) / height - 0.5;
          card.style.transform = `rotateY(${x * 15}deg) rotateX(${-y * 15}deg) scale(1.05)`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
        }}
      >
        <div className="overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="mt-4 flex justify-between items-center">
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider">{product.name}</h3>
            <p className="mt-1 text-sm text-brand-primary">${product.price.toFixed(2)}</p>
          </div>
          <button
            onClick={handleAddToCart}
            className="bg-brand-primary text-brand-bg font-bold py-2 px-4 uppercase text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0"
          >
            Add
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
