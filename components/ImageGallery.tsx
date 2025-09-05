import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectCoverflow, A11y } from 'swiper/modules';
import { generateJabaImages } from '../services/geminiService';
import { GalleryImage } from '../types';
import LoadingSpinner from './LoadingSpinner';

const ImageGallery: React.FC = () => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const generatedImages = await generateJabaImages();
        setImages(generatedImages);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchImages();
  }, []);

  if (isLoading) {
    return (
      <div className="text-center py-10">
        <LoadingSpinner />
        <p className="text-gray-400 mt-4">Generating inspiring visuals...</p>
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-500 py-10">Error loading images: {error}</div>;
  }

  return (
    <section className="container mx-auto px-6 py-12" aria-labelledby="gallery-heading">
        <h2 id="gallery-heading" className="text-3xl font-bold text-center text-white mb-8">Visual Gallery</h2>
        <Swiper
            modules={[Navigation, Pagination, EffectCoverflow, A11y]}
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            loop={true}
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: true,
            }}
            pagination={{ clickable: true }}
            navigation={true}
            className="w-full"
            a11y={{
                prevSlideMessage: 'Previous slide',
                nextSlideMessage: 'Next slide',
            }}
        >
            {images.map((image, index) => (
                <SwiperSlide key={index} className="!w-[80%] md:!w-[60%] lg:!w-[50%]">
                    <figure className="relative overflow-hidden rounded-lg shadow-lg border border-green-500/20 group">
                        <img
                            src={image.src}
                            alt={image.alt}
                            className="w-full h-full object-cover"
                        />
                        <figcaption className="absolute bottom-0 left-0 right-0 p-4 bg-black/60 text-white text-center text-sm backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            {image.alt}
                        </figcaption>
                    </figure>
                </SwiperSlide>
            ))}
        </Swiper>
    </section>
  );
};

export default ImageGallery;