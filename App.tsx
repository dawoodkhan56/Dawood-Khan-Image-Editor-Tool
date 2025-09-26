
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ControlPanel } from './components/ControlPanel';
import { ImagePreview } from './components/ImagePreview';
import { PreviewModal } from './components/PreviewModal';
import { generateEditedImage } from './services/geminiService';
import type { QualityOption } from './types';
import { QUALITY_OPTIONS } from './constants';

function App() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedImageMimeType, setUploadedImageMimeType] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [quality, setQuality] = useState<QualityOption>(QUALITY_OPTIONS[3]); // Default to 8K
  const [aspectRatio, setAspectRatio] = useState<string>('16:9'); // Default aspect ratio, though not used by the model for editing.
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
      setUploadedImageMimeType(file.type);
      setGeneratedImage(null);
      setError(null);
    };
    reader.onerror = () => {
        setError('Failed to read the image file.');
        setUploadedImage(null);
        setUploadedImageMimeType(null);
    }
    reader.readAsDataURL(file);
  };
  
  const handleGenerate = useCallback(async () => {
    if (!uploadedImage || !prompt || !uploadedImageMimeType) {
      setError('Please upload an image and enter a prompt.');
      return;
    }
    
    setIsLoading(true);
    setGeneratedImage(null);
    setError(null);

    try {
      // The base64 string from FileReader includes the data URL prefix, which needs to be removed.
      const base64Data = uploadedImage.split(',')[1];
      if (!base64Data) {
        throw new Error('Invalid image data format.');
      }
      
      let qualityPrompt = '';
      switch (quality.id) {
        case '8k':
          qualityPrompt = 'Generate in stunning 8K resolution with photorealistic detail, professional lighting, and extreme clarity. ';
          break;
        case '4k':
          qualityPrompt = 'Generate in high-detail 4K resolution with cinematic lighting. ';
          break;
        case '2k':
            qualityPrompt = 'Generate in sharp 2K resolution. ';
            break;
        case 'hd':
        default:
          qualityPrompt = 'Generate in high quality. ';
          break;
      }
      
      // Add a specific instruction to preserve the face, as requested.
      const facePrompt = `Critically important: Do not change the face of the person in the image. Keep the face 100% the same as the original. `;

      const finalPrompt = `${qualityPrompt}${facePrompt}Now, follow this instruction: ${prompt}`;

      const newImageBase64 = await generateEditedImage(base64Data, uploadedImageMimeType, finalPrompt);
      setGeneratedImage(`data:image/png;base64,${newImageBase64}`);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during image generation.');
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage, prompt, uploadedImageMimeType, quality]);

  const openPreview = () => setIsPreviewOpen(true);
  const closePreview = () => setIsPreviewOpen(false);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col p-4 sm:p-6 lg:p-8">
      <Header />
      <main className="flex-grow container mx-auto mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="flex flex-col space-y-8">
            <ImageUploader onImageUpload={handleImageUpload} uploadedImage={uploadedImage} />
            <ControlPanel
              prompt={prompt}
              setPrompt={setPrompt}
              quality={quality}
              setQuality={setQuality}
              aspectRatio={aspectRatio}
              setAspectRatio={setAspectRatio}
              onGenerate={handleGenerate}
              isLoading={isLoading}
              isReady={!!uploadedImage && !!prompt}
            />
          </div>
          <div className="flex flex-col">
             <ImagePreview
                generatedImage={generatedImage}
                isLoading={isLoading}
                error={error}
                onPreview={openPreview}
            />
          </div>
        </div>
      </main>
      {isPreviewOpen && generatedImage && (
        <PreviewModal imageUrl={generatedImage} onClose={closePreview} />
      )}
    </div>
  );
}

export default App;
