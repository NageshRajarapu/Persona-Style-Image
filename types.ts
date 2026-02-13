
export enum StyleType {
  LUXURY = 'Luxury Rich',
  CASUAL = 'Modern Casual Influencer',
  ARTISTIC = 'Creative Artistic'
}

export interface GeneratedImage {
  id: string;
  style: StyleType;
  url: string;
  prompt: string;
}

export interface AppState {
  originalImage: string | null;
  generatedImages: GeneratedImage[];
  isGenerating: boolean;
  error: string | null;
}
