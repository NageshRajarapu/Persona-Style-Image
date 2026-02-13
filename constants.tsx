
import { StyleType } from './types';

export const STYLE_PROMPTS: Record<StyleType, string> = {
  [StyleType.LUXURY]: "Transform this person into a high-end luxury look. They should be wearing a premium formal suit or high-end designer fashion, stylish sunglasses, and strike a confident pose. The background should be a clean luxury setting like a penthouse or high-end yacht deck. Use professional studio lighting with high clarity. Maintain the EXACT facial structure, skin tone, and identity of the person in the provided image. Do not distort the face.",
  [StyleType.CASUAL]: "Transform this person into a modern casual social media influencer. They should be wearing a trendy casual outfit like high-quality streetwear or a stylish cafe-ready look. The background should be a natural urban environment or a modern minimalist cafe. Use soft cinematic natural lighting. Maintain the EXACT facial structure, skin tone, and identity of the person in the provided image.",
  [StyleType.ARTISTIC]: "Transform this person into a creative artistic fashion portrait. They should be wearing a stylish, fashion-forward, unique outfit. Use dramatic or aesthetic neon/studio lighting with a social-media-ready composition. The background should be abstract or artistically blurred. Maintain the EXACT facial structure, skin tone, and identity of the person in the provided image."
};

export const STYLE_DESCRIPTIONS: Record<StyleType, string> = {
  [StyleType.LUXURY]: "Premium outfit, designer sunglasses, and elite settings.",
  [StyleType.CASUAL]: "Trendy streetwear in natural urban environments.",
  [StyleType.ARTISTIC]: "Bold fashion choices with dramatic lighting effects."
};
