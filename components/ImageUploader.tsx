
import React, { useRef } from 'react';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
  currentImage: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, currentImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelected(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto p-6">
      <div 
        onClick={() => fileInputRef.current?.click()}
        className={`relative group cursor-pointer border-2 border-dashed rounded-3xl overflow-hidden transition-all duration-300 ${
          currentImage 
            ? 'border-blue-500/50 bg-slate-800/50' 
            : 'border-slate-700 bg-slate-800/30 hover:border-blue-400 hover:bg-slate-800/50'
        }`}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
        />
        
        {currentImage ? (
          <div className="relative aspect-square md:aspect-video w-full">
            <img 
              src={currentImage} 
              alt="Original" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white font-medium bg-blue-600 px-4 py-2 rounded-lg">Change Photo</span>
            </div>
          </div>
        ) : (
          <div className="aspect-square md:aspect-video w-full flex flex-col items-center justify-center space-y-4 p-8">
            <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
              <i className="fa-solid fa-cloud-arrow-up text-2xl"></i>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold text-white">Click to upload your portrait</p>
              <p className="text-slate-400 text-sm mt-1">PNG, JPG or JPEG (Max 5MB)</p>
            </div>
          </div>
        )}
      </div>
      <p className="text-xs text-slate-500 text-center mt-4 italic">
        * For best results, use a clear, well-lit portrait looking towards the camera.
      </p>
    </div>
  );
};

export default ImageUploader;
