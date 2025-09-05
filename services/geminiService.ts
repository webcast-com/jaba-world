import { GoogleGenAI, Type } from "@google/genai";
import { JabaInfo, GalleryImage } from '../types';

const getJabaInfo = async (): Promise<JabaInfo> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Provide a comprehensive overview of the plant known as Khat, also commonly called Miraa or Jaba.
    Cover its botanical origins, deep cultural and social significance in regions like East Africa (e.g., Kenya, Ethiopia, Somalia) and the Arabian Peninsula (e.g., Yemen).
    Detail its chemical composition, focusing on cathinone and cathine, and explain its effects as a stimulant on the human body.
    Also, describe the common methods of consumption and the rituals surrounding it.
    Finally, provide an array of 4 short, engaging 'Did You Know?' style facts about Khat.
    The tone should be neutral, academic, and informative.
    Ensure the 'title' is a catchy, short phrase. The 'introduction' should be a concise paragraph. Create at least 6 'sections' with distinct headings and detailed content.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "A short, catchy title about Khat/Jaba.",
            },
            introduction: {
              type: Type.STRING,
              description: "A concise introductory paragraph about Khat."
            },
            sections: {
              type: Type.ARRAY,
              description: "An array of sections, each detailing a specific aspect of Khat.",
              items: {
                type: Type.OBJECT,
                properties: {
                  heading: {
                    type: Type.STRING,
                    description: "The heading for this section.",
                  },
                  content: {
                    type: Type.STRING,
                    description: "The detailed content for this section.",
                  },
                },
                required: ["heading", "content"],
              },
            },
            facts: {
              type: Type.ARRAY,
              description: "An array of short, interesting 'Did You Know?' style facts about Khat.",
              items: {
                type: Type.STRING,
              },
            },
          },
          required: ["title", "introduction", "sections", "facts"],
        },
      },
    });

    const jsonText = response.text.trim();
    if (!jsonText) {
      throw new Error("API returned an empty response.");
    }
    
    const jsonMatch = jsonText.match(/```json\n([\s\S]*?)\n```/);
    const parsableText = jsonMatch ? jsonMatch[1] : jsonText;

    return JSON.parse(parsableText) as JabaInfo;
  } catch (error) {
    console.error("Error fetching data from Gemini API:", error);
    throw new Error("Failed to retrieve and parse information about Jaba. The API may be unavailable or the response was malformed.");
  }
};

const generateJabaImages = async (): Promise<GalleryImage[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompts = [
    "A vibrant, detailed illustration of the Khat plant (Catha edulis), showing its green leaves and stems.",
    "A bustling marketplace scene in Yemen where fresh Khat leaves are being sold.",
    "A photorealistic image of a person chewing Khat leaves in a social gathering in Ethiopia, with traditional coffee ceremony elements nearby.",
    "An artistic representation of the stimulating effects of Khat, using abstract swirling colors and energetic lines."
  ];

  try {
    const responses = await Promise.all(prompts.map(prompt => 
      ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '16:9',
        },
      }).then(response => ({ response, prompt }))
    ));

    const generatedImages: GalleryImage[] = responses
      .map(({ response, prompt }) => {
        if (response.generatedImages && response.generatedImages.length > 0) {
          const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
          return {
            src: `data:image/jpeg;base64,${base64ImageBytes}`,
            alt: prompt,
          };
        }
        return null;
      })
      .filter((img): img is GalleryImage => img !== null);

    if (generatedImages.length === 0 && prompts.length > 0) {
        throw new Error("Image generation resulted in no images.");
    }

    return generatedImages;

  } catch (error) {
    console.error("Error generating images with Gemini API:", error);
    throw new Error("Failed to generate images about Jaba.");
  }
};

export { getJabaInfo, generateJabaImages };