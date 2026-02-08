
import { GoogleGenAI, Type } from "@google/genai";
import { VideoMetadata } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeVideoUrl(url: string): Promise<VideoMetadata> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Extract or predict metadata for this YouTube URL: ${url}. 
      If you can't access it, create plausible high-quality mock data based on the URL structure.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            thumbnail: { type: Type.STRING },
            duration: { type: Type.STRING },
            author: { type: Type.STRING },
            views: { type: Type.STRING },
          },
          required: ["title", "thumbnail", "duration", "author", "views"],
        },
      },
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback Mock Data
    return {
      title: "Sample High Quality Content",
      thumbnail: "https://picsum.photos/seed/yt/800/450",
      duration: "12:45",
      author: "Creator Pro",
      views: "1.2M views"
    };
  }
}
