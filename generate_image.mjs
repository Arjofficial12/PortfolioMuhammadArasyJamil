import { GoogleGenAI } from "@google/genai";
import fs from 'fs';
import { Buffer } from 'buffer';

// This script generates a hero image for the portfolio using Gemini 3 Pro Image.
// Usage: node generate_image.mjs

if (!process.env.API_KEY) {
  throw new Error("Error: API_KEY environment variable is required.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

async function generateHeroImage() {
  console.log("Generating hero image with gemini-3-pro-image-preview...");
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          {
            text: 'A clean, professional, and abstract 3D illustration suitable for a technology portfolio hero background. The composition should represent the intersection of Artificial Intelligence and Global Finance. Use a palette of white, light blue, silver, and slate grey. Features should include glassmorphism elements, subtle data visualization nodes, and smooth geometric shapes. Soft, cinematic lighting. High resolution, minimalist, modern aesthetic.',
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
          imageSize: "2K"
        }
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64Data = part.inlineData.data;
        const buffer = Buffer.from(base64Data, 'base64');
        fs.writeFileSync('hero-image.png', buffer);
        console.log("Success: Image saved to hero-image.png");
      }
    }
  } catch (error) {
    console.error("Failed to generate image:", error);
  }
}

generateHeroImage();