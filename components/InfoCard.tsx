import React from 'react';
import { InfoSection } from '../types';
import ShareButtons from './ShareButtons';

const InfoCard: React.FC<{ section: InfoSection }> = ({ section }) => {
  return (
    <div className="bg-gray-800/50 border border-green-500/20 rounded-lg p-6 shadow-lg hover:shadow-green-500/20 transition-shadow duration-300 flex flex-col">
      <div className="flex-grow">
        <h3 className="text-2xl font-semibold text-green-400 mb-3">{section.heading}</h3>
        <p className="text-gray-300 leading-relaxed">{section.content}</p>
      </div>
      <div className="mt-6 pt-4 border-t border-gray-700/50">
        <ShareButtons title={section.heading} context="section" />
      </div>
    </div>
  );
};

export default InfoCard;