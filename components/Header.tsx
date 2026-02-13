
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-8 px-4 text-center">
      <div className="inline-block p-2 px-4 rounded-full bg-blue-600/20 border border-blue-500/30 mb-4">
        <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase">AI Powered Styling</span>
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
        PersonaStyle <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Studio</span>
      </h1>
      <p className="text-slate-400 max-w-2xl mx-auto text-lg">
        Elevate your social media presence. Upload a single photo and instantly generate three professional-grade stylistic variations while preserving your authentic look.
      </p>
    </header>
  );
};

export default Header;
