import React, { useState, useEffect } from 'react';
import { getJabaInfo } from './services/geminiService';
import { JabaInfo } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import InfoCard from './components/InfoCard';
import LoadingSpinner from './components/LoadingSpinner';
import Footer from './components/Footer';
import ImageGallery from './components/ImageGallery';
import FactsSection from './components/FactsSection';

const App: React.FC = () => {
  const [jabaInfo, setJabaInfo] = useState<JabaInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getJabaInfo();
        setJabaInfo(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred while fetching data.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen">
          <LoadingSpinner />
          <p className="text-gray-400 mt-4">Compiling information from the digital ether...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex items-center justify-center min-h-screen text-center text-red-400 bg-red-900/20 p-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">An Error Occurred</h2>
            <p>{error}</p>
          </div>
        </div>
      );
    }
    
    if (jabaInfo) {
      return (
        <>
          <Hero title={jabaInfo.title} introduction={jabaInfo.introduction} />
          <ImageGallery />
          {jabaInfo.facts && jabaInfo.facts.length > 0 && (
            <FactsSection facts={jabaInfo.facts} />
          )}
          <main className="container mx-auto px-6 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {jabaInfo.sections.map((section, index) => (
                <InfoCard key={index} section={section} />
              ))}
            </div>
          </main>
        </>
      );
    }

    return null;
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <Header />
      {renderContent()}
      <Footer />
    </div>
  );
};

export default App;