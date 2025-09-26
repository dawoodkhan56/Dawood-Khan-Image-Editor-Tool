
import React from 'react';
import type { QualityOption } from '../types';
import { QUALITY_OPTIONS, ASPECT_RATIOS } from '../constants';
import { SparklesIcon } from './icons/SparklesIcon';

interface ControlPanelProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  quality: QualityOption;
  setQuality: (quality: QualityOption) => void;
  aspectRatio: string;
  setAspectRatio: (ratio: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
  isReady: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  prompt,
  setPrompt,
  quality,
  setQuality,
  aspectRatio,
  setAspectRatio,
  onGenerate,
  isLoading,
  isReady
}) => {
  return (
    <div className="bg-gray-800/50 rounded-xl p-6 shadow-lg border border-gray-700 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white mb-4">2. Describe Your Vision</h2>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A majestic lion wearing a crown, cinematic lighting, fantasy art..."
          className="w-full h-28 p-3 bg-gray-900 border border-gray-600 rounded-lg text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold text-white mb-3">Settings</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="quality" className="block text-sm font-medium text-gray-300 mb-2">Quality</label>
            <select
              id="quality"
              value={quality.id}
              onChange={(e) => setQuality(QUALITY_OPTIONS.find(q => q.id === e.target.value) || QUALITY_OPTIONS[0])}
              className="w-full p-2 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
            >
              {QUALITY_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>
          <div>
             <label htmlFor="aspectRatio" className="block text-sm font-medium text-gray-300 mb-2">Aspect Ratio</label>
             <select
                id="aspectRatio"
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value)}
                className="w-full p-2 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
             >
                {ASPECT_RATIOS.map((ratio) => (
                    <option key={ratio} value={ratio}>{ratio}</option>
                ))}
            </select>
             <p className="text-xs text-gray-500 mt-1">Note: The AI will try to match the source image's aspect ratio.</p>
          </div>
        </div>
      </div>
      
      <button
        onClick={onGenerate}
        disabled={isLoading || !isReady}
        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          <>
            <SparklesIcon className="w-5 h-5" />
            Generate Image
          </>
        )}
      </button>
    </div>
  );
};
