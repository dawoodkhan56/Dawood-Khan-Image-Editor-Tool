
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="inline-flex items-center justify-center gap-3">
        <SparklesIcon className="w-8 h-8 text-cyan-400" />
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          Dawood Khan
          <span className="ml-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
            Image Tools
          </span>
        </h1>
      </div>
      <p className="mt-3 text-lg text-gray-400 max-w-2xl mx-auto">
        Transform your pictures with the power of AI. Upload an image, describe your vision, and watch it come to life.
      </p>
    </header>
  );
};
