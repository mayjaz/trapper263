
import React, { useState, useEffect } from 'react';
import type { Product } from '../types';
import { Link } from 'react-router-dom';

interface Carousel3DProps {
  items: Product[];
}

const Carousel3D: React.FC<Carousel3DProps> = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [items.length]);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
  };
  
  const getStyle = (index: number) => {
    const offset = (index - activeIndex + items.length) % items.length;
    
    if (offset === 0) {
      return { transform: 'translateX(0) scale(1)', zIndex: 3, opacity: 1 };
    }
    
    const isPrev = offset > items.length / 2;
    const distance = isPrev ? items.length - offset : offset;
    const xTranslate = isPrev ? -35 * distance : 35 * distance;
    const scale = 1 - 0.2 * distance;
    const z = 2 - distance;
    const opacity = 1 - 0.4 * distance;

    return {
      transform: `translateX(${xTranslate}%) scale(${scale})`,
      zIndex: z,
      opacity: opacity,
    };
  };

  return (
    <div className="relative w-full h-96 my-16 flex items-center justify-center" style={{ perspective: '1500px' }}>
      <div className="relative w-[40%] h-full" style={{ transformStyle: 'preserve-3d' }}>
        {items.map((item, index) => (
          <Link
            to={`/product/${item.id}`}
            key={item.id}
            className="absolute top-0 left-0 w-full h-full transition-all duration-500 ease-out cursor-pointer group"
            style={getStyle(index)}
          >
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover border-4 border-brand-accent"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
               <span className="text-white text-lg font-bold p-4 bg-brand-primary text-brand-bg">{item.name}</span>
            </div>
          </Link>
        ))}
      </div>
       <div className="absolute bottom-[-40px] flex justify-center space-x-2">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${activeIndex === index ? 'bg-brand-primary' : 'bg-brand-accent hover:bg-gray-500'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel3D;
