
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import PageWrapper from '../components/PageWrapper';
import ProductCard from '../components/ProductCard';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const product = PRODUCTS.find(p => p.id === parseInt(id || ''));

  if (!product) {
    return (
      <PageWrapper className="text-center py-20">
        <h1 className="text-4xl text-brand-primary font-bold">Product Not Found</h1>
        <p className="mt-4">Looks like this piece is off the grid.</p>
        <Link to="/shop" className="mt-8 inline-block bg-brand-primary text-brand-bg font-bold py-3 px-8 uppercase text-sm tracking-wider hover:opacity-90">
          Back to Shop
        </Link>
      </PageWrapper>
    );
  }

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <PageWrapper>
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <img src={product.imageUrl} alt={product.name} className="w-full h-auto object-cover border-2 border-brand-accent" />
          </div>
          <div>
            <Link to={`/shop/${product.category}`} className="text-sm uppercase text-brand-primary tracking-wider">{product.category}</Link>
            <h1 className="text-4xl md:text-5xl font-bold uppercase mt-2">{product.name}</h1>
            <p className="text-3xl text-brand-primary mt-4">${product.price.toFixed(2)}</p>
            <p className="mt-6 text-gray-300">{product.description}</p>
            
            <div className="mt-8 p-6 bg-brand-secondary border-l-4 border-brand-primary">
              <h3 className="font-bold text-white uppercase tracking-wider">The Philosophy</h3>
              <p className="mt-2 text-gray-400 italic">"{product.philosophy}"</p>
            </div>

            <button
              onClick={() => addToCart(product)}
              className="mt-8 w-full bg-brand-primary text-brand-bg font-bold py-4 px-10 uppercase text-sm tracking-wider hover:opacity-90 transition-opacity transform hover:scale-105"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="py-20 bg-brand-secondary">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center uppercase mb-12">Related Hustles</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
                </div>
            </div>
        </div>
      )}
    </PageWrapper>
  );
};

export default ProductPage;
