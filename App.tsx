
import React, { useState } from 'react';
import { AppState, StyleType, GeneratedImage } from './types';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ResultCard from './components/ResultCard';
import { generateStyledImage } from './services/gemini';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    originalImage: null,
    generatedImages: [],
    isGenerating: false,
    error: null,
  });

  const handleImageSelected = (base64: string) => {
    setState(prev => ({
      ...prev,
      originalImage: base64,
      generatedImages: [],
      error: null
    }));
  };

  const handleGenerate = async () => {
    if (!state.originalImage) return;

    setState(prev => ({ ...prev, isGenerating: true, error: null }));

    try {
      const styles = [StyleType.LUXURY, StyleType.CASUAL, StyleType.ARTISTIC];
      
      // We generate them one by one for better progress visualization or concurrent
      const generationPromises = styles.map(async (style) => {
        const url = await generateStyledImage(state.originalImage!, style);
        return {
          id: Math.random().toString(36).substr(2, 9),
          style,
          url,
          prompt: style // Using style name as simple prompt reference
        };
      });

      const results = await Promise.all(generationPromises);
      
      setState(prev => ({
        ...prev,
        generatedImages: results,
        isGenerating: false
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isGenerating: false,
        error: err.message || "An unexpected error occurred during generation."
      }));
    }
  };

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4">
        {/* Upload Section */}
        <section className="mb-12">
          <ImageUploader 
            onImageSelected={handleImageSelected} 
            currentImage={state.originalImage} 
          />
          
          <div className="flex justify-center mt-8">
            <button
              onClick={handleGenerate}
              disabled={!state.originalImage || state.isGenerating}
              className={`
                px-8 py-4 rounded-2xl font-bold text-lg flex items-center space-x-3 transition-all transform active:scale-95
                ${!state.originalImage || state.isGenerating 
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-xl hover:shadow-blue-500/20 hover:-translate-y-1'}
              `}
            >
              {state.isGenerating ? (
                <>
                  <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Generating Magic...</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-wand-magic-sparkles"></i>
                  <span>Generate Styles</span>
                </>
              )}
            </button>
          </div>
          
          {state.error && (
            <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-center max-w-xl mx-auto">
              <i className="fa-solid fa-triangle-exclamation mr-2"></i>
              {state.error}
            </div>
          )}
        </section>

        {/* Results Grid */}
        {state.generatedImages.length > 0 && (
          <section className="mt-20 animate-in fade-in slide-in-from-bottom-10 duration-700">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-white">Your Stylized Portraits</h2>
              <span className="text-slate-400 bg-slate-800 px-4 py-1.5 rounded-full text-sm font-medium">
                3 Variants Ready
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {state.generatedImages.map((image) => (
                <ResultCard 
                  key={image.id} 
                  image={image} 
                  originalImage={state.originalImage!} 
                />
              ))}
            </div>
          </section>
        )}

        {/* Loading Placeholders */}
        {state.isGenerating && state.generatedImages.length === 0 && (
          <section className="mt-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-slate-800/20 border border-slate-700/50 rounded-3xl aspect-[3/4] animate-pulse flex flex-col items-center justify-center">
                   <i className="fa-solid fa-sparkles text-slate-700 text-4xl mb-4"></i>
                   <div className="h-4 w-32 bg-slate-700 rounded-full"></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Features/Trust Section */}
        {!state.originalImage && !state.isGenerating && (
          <section className="mt-32 border-t border-slate-800 pt-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div>
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <i className="fa-solid fa-face-smile text-blue-400 text-xl"></i>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Facial Preservation</h3>
                <p className="text-slate-400">Our advanced AI maintains your core facial structure, skin tone, and unique identity traits.</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <i className="fa-solid fa-camera-retro text-purple-400 text-xl"></i>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Studio Quality</h3>
                <p className="text-slate-400">Each generation applies professional lighting and composition used by top influencers.</p>
              </div>
              <div>
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <i className="fa-solid fa-share-nodes text-green-400 text-xl"></i>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Social Ready</h3>
                <p className="text-slate-400">High-resolution outputs optimized for Instagram, LinkedIn, and personal branding.</p>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="mt-32 text-center text-slate-500 text-sm">
        <p>© 2024 PersonaStyle Studio. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;
