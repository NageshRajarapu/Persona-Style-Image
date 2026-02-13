
import { GoogleGenAI } from "@google/genai";
import { StyleType } from "../types";
import { STYLE_PROMPTS } from "../constants";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const generateStyledImage = async (
  base64Image: string,
  style: StyleType
): Promise<string> => {
  const ai = getAIClient();
  const model = "gemini-2.5-flash-image";

  const imagePart = {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64Image.split(',')[1],
    },
  };

  const textPart = {
    text: STYLE_PROMPTS[style]
  };

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [imagePart, textPart] },
    });

    const candidate = response.candidates?.[0];
    if (!candidate) throw new Error("No response generated from AI");

    for (const part of candidate.content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data found in AI response");
  } catch (error) {
    console.error(`Error generating ${style} image:`, error);
    throw error;
  }
};
