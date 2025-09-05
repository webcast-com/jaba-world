import React from 'react';

interface HeroProps {
  title: string;
  introduction: string;
}

const Hero: React.FC<HeroProps> = ({ title, introduction }) => {
  return (
    <div 
      className="relative bg-cover bg-center" 
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1576169931333-5bc1e7048704?q=80&w=1974&auto=format&fit=crop')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gray-900/75"></div>

      <section className="relative container mx-auto px-6 py-24 sm:py-32 text-center z-10">
        <h2 className="text-5xl font-extrabold text-white leading-tight">
          {title}
        </h2>
        <p className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto">
          {introduction}
        </p>
      </section>
    </div>
  );
};

export default Hero;
