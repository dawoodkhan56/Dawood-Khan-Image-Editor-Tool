
import { GoogleGenAI, Modality } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateEditedImage(
  base64ImageData: string,
  mimeType: string,
  prompt: string
): Promise<string> {
  const model = 'gemini-2.5-flash-image-preview';

  const imagePart = {
    inlineData: {
      data: base64ImageData,
      mimeType: mimeType,
    },
  };

  const textPart = {
    text: prompt,
  };

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [imagePart, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    if (response.candidates && response.candidates.length > 0) {
      const imagePart = response.candidates[0].content.parts.find(
        (part) => part.inlineData
      );
      if (imagePart && imagePart.inlineData) {
        return imagePart.inlineData.data;
      }
    }
    
    // Check for safety ratings or other reasons for no content
    const blockReason = response.candidates?.[0]?.finishReason;
    if (blockReason && blockReason !== 'STOP') {
        throw new Error(`Image generation blocked. Reason: ${blockReason}`);
    }

    throw new Error('No image was generated. The model may not have returned an image for this prompt.');

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Failed to generate image due to an API error.');
  }
}
