'use client';

import React from 'react';
import Link from 'next/link';

interface HeroProps {
  title: string;
  subtitle: string;
  backgroundImage?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
}

const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  backgroundImage = '/hero-bg.jpg',
  primaryButtonText = 'JOIN US',
  primaryButtonHref = '/join',
  secondaryButtonText = 'ABOUT US',
  secondaryButtonHref = '/about',
}) => {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${backgroundImage})`,
      }}
    >
      <div className="container mx-auto px-4 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          {title}
        </h1>
        
        <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto">
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Link
            href={secondaryButtonHref}
            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300 font-semibold"
          >
            {secondaryButtonText}
          </Link>
          
          <Link
            href={primaryButtonHref}
            className="bg-red-600 text-white px-8 py-3 rounded-full hover:bg-red-700 transition-all duration-300 font-semibold"
          >
            {primaryButtonText}
          </Link>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-blue-600 p-6 rounded-lg hover:bg-blue-700 transition-colors duration-300 cursor-pointer">
            <div className="text-3xl mb-4">👥</div>
            <h3 className="text-lg font-semibold mb-2">JOIN</h3>
            <p className="text-sm">Bergabung dengan komunitas</p>
          </div>
          
          <div className="bg-red-600 p-6 rounded-lg hover:bg-red-700 transition-colors duration-300 cursor-pointer">
            <div className="text-3xl mb-4">📅</div>
            <h3 className="text-lg font-semibold mb-2">EVENT</h3>
            <p className="text-sm">Ikuti acara terbaru</p>
          </div>
          
          <div className="bg-green-600 p-6 rounded-lg hover:bg-green-700 transition-colors duration-300 cursor-pointer">
            <div className="text-3xl mb-4">🎤</div>
            <h3 className="text-lg font-semibold mb-2">SPEAKER</h3>
            <p className="text-sm">Menjadi pembicara</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

