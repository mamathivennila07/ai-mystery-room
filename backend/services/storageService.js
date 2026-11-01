import { GoogleGenAI } from '@google/genai';
import { v2 as cloudinary } from 'cloudinary';

let configured = false;
function configure() {
  if (configured) return;
  cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET, secure: true });
  configured = true;
}

export async function renderCaseImages(investigation) {
  const hasStorage = process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET;
  const imageItems = investigation.evidence.filter((item) => item.type === 'image' || item.type === 'cctv');
  if (!hasStorage || !process.env.GEMINI_API_KEY || !imageItems.length) {
    investigation.mediaStatus = 'not_configured';
    return investigation;
  }
  configure();
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  for (const item of imageItems) {
    try {
      const response = await ai.models.generateContent({
        model: process.env.GEMINI_IMAGE_MODEL || 'gemini-3.1-flash-image',
        contents: `Create a fictional ${item.type === 'cctv' ? 'security-camera still frame' : 'evidence illustration'} for a detective puzzle. Do not depict real people, real case evidence, graphic violence, logos, written labels, or identifying real-world information. ${item.content?.imagePrompt || item.content?.visualDescription || item.content?.sceneDescription || item.content?.observations || item.description}`,
        config: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '4:3', imageSize: '1K' } }
      });
      const part = response.candidates?.[0]?.content?.parts?.find((entry) => entry.inlineData?.data);
      if (!part) continue;
      const mime = part.inlineData.mimeType || 'image/png';
      const dataUri = `data:${mime};base64,${part.inlineData.data}`;
      const uploaded = await cloudinary.uploader.upload(dataUri, { folder: 'ai-mystery-room/evidence', resource_type: 'image' });
      item.imageUrl = uploaded.secure_url;
      item.metadata = { ...(item.metadata || {}), mediaLabel: 'AI-generated fictional illustration', mediaProvider: 'gemini-cloudinary' };
    } catch (error) {
      console.error('Evidence image generation failed', item.evidenceId);
    }
  }
  investigation.mediaStatus = imageItems.every((item) => item.imageUrl) ? 'generated' : 'partial';
  return investigation;
}


