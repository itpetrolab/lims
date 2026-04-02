import { GoogleGenAI, Type } from "@google/genai";
import { Sample } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeSampleResults = async (sample: Sample) => {
  try {
    const prompt = `
      Act as a Senior Tribologist and Laboratory Manager.
      Analyze the following laboratory results for a used oil sample.

      Equipment: ${sample.equipmentType} (${sample.equipmentId})
      Oil Type: ${sample.sampleType}
      
      Test Results:
      ${JSON.stringify(sample.results, null, 2)}

      Context:
      - Iron (Fe), Copper (Cu), Lead (Pb), Aluminum (Al), Chromium (Cr) are wear metals (ppm).
      - Silicon (Si) is usually dirt/dust (ppm).
      - Viscosity is in cSt.
      - Water is in ppm.
      - TBN (Total Base Number) indicates remaining additive life.

      Provide a JSON response with:
      1. "status": One of "Normal", "Caution", "Critical".
      2. "analysis": A concise paragraph (max 50 words) explaining the diagnosis.
      3. "recommendations": A list of up to 3 actionable maintenance recommendations.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING, enum: ["Normal", "Caution", "Critical"] },
            analysis: { type: Type.STRING },
            recommendations: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    throw error;
  }
};
