import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnimationConfig, DefaultConfig } from "../types";

// Safely access process.env to prevent crashes in browser-only environments
const getApiKey = () => {
  try {
    if (typeof process !== 'undefined' && process.env) {
      return process.env.API_KEY;
    }
  } catch (e) {
    // Ignore error
  }
  return undefined;
};

const apiKey = getApiKey();

// Schema definition for the response
const configSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    backgroundColor: {
      type: Type.STRING,
      description: "Hex color code for the background (e.g. #FF0000)",
    },
    eggColor: {
      type: Type.STRING,
      description: "Hex color code for the egg (e.g. #FFFFFF)",
    },
    baseColor: {
      type: Type.STRING,
      description: "Hex color code for the curved base/shadow (e.g. #CCCCCC)",
    },
    animationSpeed: {
      type: Type.NUMBER,
      description: "Animation duration in seconds (0.2 to 2.0). Lower is faster.",
    },
    description: {
      type: Type.STRING,
      description: "A short catchy name for this style",
    }
  },
  required: ["backgroundColor", "eggColor", "baseColor", "animationSpeed", "description"],
};

export const generateEggStyle = async (prompt: string): Promise<Partial<AnimationConfig>> => {
  if (!apiKey) {
    console.warn("API_KEY not found in environment variables. Returning default config.");
    return DefaultConfig;
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Create a visual style configuration for a bouncing egg animation based on this description: "${prompt}".
      
      If the description is vague, be creative. 
      The egg is a simple vector shape on a solid background.
      Return valid Hex color codes.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: configSchema,
        systemInstruction: "You are a UI/UX expert specializing in minimal vector animations.",
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("Empty response from Gemini");
    }

    const data = JSON.parse(jsonText);
    
    // Validate bounds for speed to prevent breaking the animation
    let speed = data.animationSpeed;
    if (speed < 0.2) speed = 0.2;
    if (speed > 3.0) speed = 3.0;

    return {
      ...DefaultConfig, // Fallback
      backgroundColor: data.backgroundColor,
      eggColor: data.eggColor,
      baseColor: data.baseColor,
      animationSpeed: speed,
      description: data.description,
    };

  } catch (error) {
    console.error("Failed to generate style with Gemini:", error);
    throw error;
  }
};