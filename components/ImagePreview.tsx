
import React from 'react';
import { Loader } from './Loader';
import { DownloadIcon } from './icons/DownloadIcon';

interface ImagePreviewProps {
  generatedImage: string | null;
  isLoading: boolean;
  error: string | null;
  onPreview: () => void;
}

const Placeholder = () => (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
        <div className="w-16 h-16 mb-4 rounded-full bg-gray-800 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-400">Your Masterpiece Awaits</h3>
        <p className="text-sm">The generated image will appear here.</p>
    </div>
);

export const ImagePreview: React.FC<ImagePreviewProps> = ({ generatedImage, isLoading, error, onPreview }) => {
  return (
    <div className="bg-gray-800/50 rounded-xl shadow-lg border border-gray-700 w-full h-full min-h-[400px] lg:min-h-0 flex flex-col p-6">
      <h2 className="text-xl font-bold text-white mb-4 flex-shrink-0">3. Result</h2>
      <div className="flex-grow flex items-center justify-center bg-black/30 rounded-lg relative overflow-hidden">
        {isLoading && <Loader />}
        {!isLoading && error && (
          <div className="text-center text-red-400 p-4">
            <p className="font-semibold">Generation Failed</p>
            <p className="text-sm">{error}</p>
          </div>
        )}
        {!isLoading && !error && !generatedImage && <Placeholder />}
        {!isLoading && !error && generatedImage && (
          <div className="w-full h-full group">
            <img src={generatedImage} alt="Generated result" className="w-full h-full object-contain" />
            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={onPreview}
                    className="bg-white text-black font-semibold py-2 px-5 rounded-full hover:bg-gray-200 transition-colors"
                >
                    Preview
                </button>
                <a
                    href={generatedImage}
                    download="dawood-khan-ai-image.png"
                    className="inline-flex items-center gap-2 bg-cyan-500 text-white font-semibold py-2 px-5 rounded-full hover:bg-cyan-600 transition-colors"
                >
                    <DownloadIcon className="w-5 h-5" />
                    Download
                </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
