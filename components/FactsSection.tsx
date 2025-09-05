import React from 'react';
import ShareButtons from './ShareButtons';

interface FactsSectionProps {
  facts: string[];
}

const FactsSection: React.FC<FactsSectionProps> = ({ facts }) => {
  return (
    <section className="container mx-auto px-6 py-12">
      <div className="bg-gray-800/60 border border-green-500/20 rounded-lg p-8 shadow-lg">
        <h2 className="text-3xl font-bold text-center text-white mb-8">Did You Know?</h2>
        <ul className="space-y-6">
          {facts.map((fact, index) => (
            <li key={index} className="flex items-start border-b border-gray-700/50 pb-6 last:border-b-0 last:pb-0">
              <span className="flex-shrink-0 mr-4 mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </span>
              <div className="flex-grow">
                <p className="text-gray-300 leading-relaxed">{fact}</p>
                <div className="mt-4">
                  <ShareButtons title={fact} context="fact" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default FactsSection;