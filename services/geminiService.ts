import { GoogleGenAI, Modality } from '@google/genai';
import { CustomizationOptions } from '../types';

/**
 * Generates a passport photo using the Gemini AI model.
 * It takes a user's photo and customization options to produce a
 * government-compliant ID photo.
 */
export const generatePassportPhoto = async (
  base64Image: string,
  options: CustomizationOptions
): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // The parts array will hold the user's image, the prompt, and a background image if provided.
    const parts: any[] = [
      {
        inlineData: {
          data: base64Image,
          mimeType: 'image/jpeg', // imageUtils converts all uploads to jpeg
        },
      },
    ];

    let backgroundPrompt: string;

    if (options.background.type === 'color') {
      backgroundPrompt = `Change the background to a solid, even color with the hex code ${options.background.value}. The background should be completely uniform with no shadows or variations.`;
    } else {
      // If a background image is provided, add it to the parts array.
      backgroundPrompt = `Use the second image provided as the new background. Blend the person seamlessly into it.`;
      parts.push({
        inlineData: {
          data: options.background.value, // This is the base64 string of the background image
          mimeType: 'image/jpeg', // Assuming background uploads are also processed
        },
      });
    }

    const textPrompt = {
      text: `You are an expert photo editor specializing in official ID and passport photos.
Your task is to edit the primary photo of the person to create a government-compliant passport photo based on the following strict instructions.
Do not change the person's facial features.

1.  **Clothing:** Change the person's clothing to a professional ${options.clothColor} ${options.clothType}. The new clothing must look photorealistic and fit the person naturally.
2.  **Background:** ${backgroundPrompt}
3.  **Gaze & Head Position:** The person must be looking directly into the camera. Their head should be centered and upright. If their gaze is slightly off, correct it subtly to be forward-facing.
4.  **Expression:** Ensure the person has a neutral facial expression with their mouth closed.
5.  **Final Composition:** The output must be a high-resolution headshot showing the person from the chest up. It must be sharp, well-lit, and photorealistic. Do not add any watermarks, text, or borders.
`,
    };

    parts.push(textPrompt);

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    // Extract the base64 data of the generated image from the response.
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }

    // If no image is returned, return null.
    return null;
  } catch (error) {
    console.error('Error generating passport photo with Gemini:', error);
    // Propagate a more user-friendly error message.
    if (error instanceof Error) {
        throw new Error(`AI generation failed: ${error.message}`);
    }
    throw new Error('An unknown error occurred during AI image generation.');
  }
};
