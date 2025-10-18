
import React from 'react';

interface MarqueeProps {
  text: string;
}

const Marquee: React.FC<MarqueeProps> = ({ text }) => {
  return (
    <div className="bg-brand-primary text-brand-bg font-bold overflow-hidden whitespace-nowrap h-10 flex items-center">
      <div className="animate-marquee inline-block">
        <span className="mx-12">{text}</span>
        <span className="mx-12">{text}</span>
        <span className="mx-12">{text}</span>
        <span className="mx-12">{text}</span>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
          will-change: transform;
        }
      `}</style>
    </div>
  );
};

export default Marquee;
