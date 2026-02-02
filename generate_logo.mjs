
import { GoogleGenAI } from "@google/genai";
import fs from 'fs';
import { Buffer } from 'buffer';

// Usage: node generate_logo.mjs
// This generates the "Fusion Symbol" for the Netflix-style intro.

if (!process.env.API_KEY) {
  throw new Error("Error: API_KEY environment variable is required.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

async function generateLogo() {
  console.log("Generating Fusion Symbol (Financial + AI)...");
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          {
            text: 'A minimalist, powerful logo symbol floating in a black void. The symbol is a seamless fusion of a digital brain (neural network nodes) and a financial candlestick chart. The brain synapses morph into trading candles. Colors: Neon Cyan and Gold. Style: vector art, cinematic lighting, glowing edges, high contrast, 8k resolution, centered.',
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: "1K"
        }
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64Data = part.inlineData.data;
        const buffer = Buffer.from(base64Data, 'base64');
        fs.writeFileSync('fusion-logo.png', buffer);
        console.log("Success: Logo saved to fusion-logo.png");
      }
    }
  } catch (error) {
    console.error("Failed to generate logo:", error);
  }
}

generateLogo();
