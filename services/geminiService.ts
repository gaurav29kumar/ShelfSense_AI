
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const getShelfInsights = async (inventoryData: any, query: string) => {
  if (!API_KEY) return "API Key not configured. Please check environment variables.";

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        You are ShelfSense AI, an expert retail inventory consultant. 
        Context: The following is the current inventory and customer interaction data:
        ${JSON.stringify(inventoryData)}
        
        User Question: ${query}
        
        Instructions:
        1. Analyze the data for "Intent to Purchase" (pick vs return).
        2. Identify waste risks (expiring soon).
        3. Provide actionable, concise advice.
        4. Use professional yet friendly tone.
      `,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text || "I'm sorry, I couldn't generate insights at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error communicating with the AI consultant.";
  }
};

export const analyzeLiveFrame = async (base64Image: string) => {
  if (!API_KEY) return null;
  
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image
          }
        },
        {
          text: "Detect any customers interacting with grocery shelves. Provide location and action (picking or returning) in a JSON list format: [{id, type, box: {x, y, w, h}}]."
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              type: { type: Type.STRING, description: 'pick or return or browsing' },
              box: {
                type: Type.OBJECT,
                properties: {
                  x: { type: Type.NUMBER },
                  y: { type: Type.NUMBER },
                  w: { type: Type.NUMBER },
                  h: { type: Type.NUMBER }
                }
              }
            }
          }
        }
      }
    });
    
    return JSON.parse(response.text || "[]");
  } catch (error) {
    return [];
  }
};
