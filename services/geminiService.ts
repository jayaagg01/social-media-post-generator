
import { GoogleGenAI, Type } from "@google/genai";
import { PostRequest, ApiResponse, GeneratedPost } from "../types";

export const generateSocialPosts = async (params: PostRequest): Promise<GeneratedPost[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    You are an expert Social Media Manager. Create highly engaging posts for a product with the following details:
    Product Name: ${params.productName}
    Description: ${params.description}
    Target Audience: ${params.targetAudience}
    Tone of Voice: ${params.tone}
    Platforms: ${params.platforms.join(", ")}

    For each platform, provide:
    1. The post text (optimized for that platform's character limits and best practices).
    2. A list of 3-5 relevant hashtags.
    3. A detailed image generation prompt that would complement this post perfectly.

    Ensure each platform's post is unique and specifically tailored to that platform's audience and format.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          posts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                platform: { type: Type.STRING },
                content: { type: Type.STRING },
                hashtags: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                imagePrompt: { type: Type.STRING }
              },
              required: ["platform", "content", "hashtags", "imagePrompt"]
            }
          }
        },
        required: ["posts"]
      }
    }
  });

  const result = JSON.parse(response.text || '{"posts": []}') as ApiResponse;
  return result.posts;
};

export const generatePostImage = async (prompt: string): Promise<string | null> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Image generation failed:", error);
  }
  return null;
};
