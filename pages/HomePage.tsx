
import React from 'react';
import { Link } from 'react-router-dom';
import Carousel3D from '../components/Carousel3D';
import ProductCard from '../components/ProductCard';
import PageWrapper from '../components/PageWrapper';
import { PRODUCTS } from '../constants';

const HomePage: React.FC = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);
  const carouselProducts = PRODUCTS.slice(0, 5);

  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="h-[70vh] flex flex-col items-center justify-center text-center bg-brand-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="z-10">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter animate-fade-in-up">
            Stay Trapping
            <br />
            <span className="text-brand-primary">Productively</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            The official uniform of the productive hustle. Where style reflects substance and fashion signals economic agency.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-block bg-brand-primary text-brand-bg font-bold py-4 px-10 uppercase text-sm tracking-wider hover:opacity-90 transition-opacity transform hover:scale-105 animate-fade-in-up"
            style={{ animationDelay: '0.4s' }}
          >
            Shop The Movement
          </Link>
        </div>
        <style>{`
          .bg-grid-pattern {
            background-image: linear-gradient(to right, #333333 1px, transparent 1px), linear-gradient(to bottom, #333333 1px, transparent 1px);
            background-size: 40px 40px;
          }
           @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fade-in-up {
            animation: fadeInUp 0.8s ease-out forwards;
          }
        `}</style>
      </section>

      {/* 3D Carousel Section */}
      <section className="py-20 bg-brand-secondary">
        <Carousel3D items={carouselProducts} />
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-brand-bg">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center uppercase mb-12">Featured Gear</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold uppercase">Join the Movement</h2>
          <p className="mt-4 max-w-3xl mx-auto text-gray-300">
            TRAPKIT™ is more than a brand. It's a statement. It's a commitment to building, learning, and owning your future.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/shop" className="w-full sm:w-auto bg-brand-primary text-brand-bg font-bold py-4 px-10 uppercase text-sm tracking-wider hover:opacity-90 transition-opacity">
              Shop The Uniform
            </Link>
            <Link to="/about" className="w-full sm:w-auto bg-transparent border-2 border-brand-primary text-brand-primary font-bold py-4 px-10 uppercase text-sm tracking-wider hover:bg-brand-primary hover:text-brand-bg transition-colors">
              Learn The Philosophy
            </Link>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default HomePage;
