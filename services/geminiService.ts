
import { GoogleGenAI, Type } from "@google/genai";
import { PlantInfo } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePlantImage = async (
  base64Image: string,
  latitude?: number | null,
  longitude?: number | null
): Promise<PlantInfo> => {
  const model = 'gemini-3-flash-preview';
  
  let prompt = "Analyze this image and identify the plant, tree, or herb. Provide accurate details in JSON format with scientific name, habitat information, and uses.";
  
  // Add location context if available
  if (latitude !== null && latitude !== undefined && longitude !== null && longitude !== undefined) {
    prompt += `\n\nLocation context (GPS: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}): Consider common plants in this geographic location when making your identification.`;
  }

  const response = await ai.models.generateContent({
    model: model,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/png',
            data: base64Image.split(',')[1],
          },
        },
        { text: prompt }
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          scientificName: { type: Type.STRING },
          category: { 
            type: Type.STRING,
            description: "Must be one of: Plant, Tree, Herb, Unknown" 
          },
          description: { type: Type.STRING },
          uses: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["name", "scientificName", "category", "description", "uses"],
      },
    },
  });

  const text = response.text;
  if (!text) throw new Error("No analysis received from AI.");
  
  return JSON.parse(text) as PlantInfo;
};
