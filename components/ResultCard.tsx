
import React from 'react';
import { GeneratedImage } from '../types';
import { STYLE_DESCRIPTIONS } from '../constants';

interface ResultCardProps {
  image: GeneratedImage;
  originalImage: string;
}

const ResultCard: React.FC<ResultCardProps> = ({ image, originalImage }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `PersonaStyle_${image.style.replace(/\s+/g, '_')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-3xl overflow-hidden flex flex-col h-full group">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img 
          src={image.url} 
          alt={image.style} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Comparison Overlay (Optional Toggle in real apps, here always available via hover) */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
            <div className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/10">
                {image.style}
            </div>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-2">{image.style}</h3>
        <p className="text-slate-400 text-sm mb-6 flex-grow">
          {STYLE_DESCRIPTIONS[image.style]}
        </p>
        
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={handleDownload}
            className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-4 rounded-xl transition-colors text-sm"
          >
            <i className="fa-solid fa-download"></i>
            <span>Save</span>
          </button>
          <div className="flex items-center justify-center space-x-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2.5 px-4 rounded-xl transition-colors text-sm cursor-help relative group/tooltip">
            <i className="fa-solid fa-circle-info"></i>
            <span>Details</span>
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-900 text-[10px] rounded-lg opacity-0 pointer-events-none group-hover/tooltip:opacity-100 transition-opacity z-10 border border-slate-700">
              Generated with AI preserving facial structure and identity.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
