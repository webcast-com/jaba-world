import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50 border-b border-green-500/10">
      <div className="container mx-auto px-6 py-4">
        <h1 className="text-3xl font-bold text-white tracking-wider">
          The Jaba <span className="text-green-400">Chronicles</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
