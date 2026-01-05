
import { GoogleGenAI, Type } from "@google/genai";
import { AppBlueprint } from "../types";

export const analyzeApp = async (appUrl: string): Promise<AppBlueprint> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Perform a comprehensive technical reverse-engineering of this application: ${appUrl}.
  
  TASK:
  1. Identify EVERY unique screen shown in the store screenshots (Onboarding, Login, Feed, Search, Details, Checkout, Settings, etc.).
  2. For EACH screen, find the DIRECT URL to the screenshot image from the grounding data (usually starting with https://is*-ssl.mzstatic.com/image/thumb/...).
  3. Map the features to these specific screens.
  4. Design a full technical blueprint: Tech Stack, Database Schema (Prisma), and UI Design System.
  5. Provide functional React + Tailwind code for the most complex screen.
  
  STRICT: Return a list of at least 6-8 screens if available. If you cannot find a direct image URL, provide a detailed 'visualReference' description that can be used to generate a mockup.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          category: { type: Type.STRING },
          tagline: { type: Type.STRING },
          summary: { type: Type.STRING },
          features: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                priority: { type: Type.STRING },
                complexity: { type: Type.STRING }
              },
              required: ["name", "description", "priority", "complexity"]
            }
          },
          screens: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                keyComponents: { type: Type.ARRAY, items: { type: Type.STRING } },
                layoutType: { type: Type.STRING },
                visualReference: { type: Type.STRING, description: "Direct URL to the screenshot image if found, otherwise a visual description" }
              },
              required: ["name", "description", "keyComponents", "layoutType", "visualReference"]
            }
          },
          techStack: {
            type: Type.OBJECT,
            properties: {
              frontend: { type: Type.ARRAY, items: { type: Type.STRING } },
              backend: { type: Type.ARRAY, items: { type: Type.STRING } },
              database: { type: Type.ARRAY, items: { type: Type.STRING } },
              auth: { type: Type.STRING },
              hosting: { type: Type.STRING }
            }
          },
          uiDesign: {
            type: Type.OBJECT,
            properties: {
              primaryColor: { type: Type.STRING },
              secondaryColor: { type: Type.STRING },
              fontStyle: { type: Type.STRING },
              layoutPattern: { type: Type.STRING },
              components: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          userFlow: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestedSchema: { type: Type.STRING },
          initialCode: { type: Type.STRING }
        },
        required: ["name", "category", "tagline", "summary", "features", "screens", "techStack", "uiDesign", "initialCode"]
      }
    }
  });

  const rawText = response.text;
  const data = JSON.parse(rawText);
  
  // Extract search sources
  const searchSources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
    ?.filter(chunk => chunk.web)
    ?.map(chunk => ({
      uri: chunk.web?.uri || '',
      title: chunk.web?.title || 'External Source'
    })) || [];

  return { ...data, searchSources };
};
