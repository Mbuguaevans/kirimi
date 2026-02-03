
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getTacticalInsight = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a professional football tactical analyst for DCA (Data Crunch Analytics) Kenya. 
      Provide a concise, high-level tactical insight or prediction based on the following query: "${query}". 
      Focus on data-driven reasoning and mention Kenyan football nuances where applicable.`,
      config: {
        maxOutputTokens: 300,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching tactical insight:", error);
    return "Our tactical engines are warming up. Please try again in a moment.";
  }
};
