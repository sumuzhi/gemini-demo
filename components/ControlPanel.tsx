import React, { useState } from 'react';
import { AnimationConfig, DefaultConfig } from '../types';
import { generateEggStyle } from '../services/geminiService';

interface ControlPanelProps {
  config: AnimationConfig;
  onConfigChange: (newConfig: AnimationConfig) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ config, onConfigChange }) => {
  const [aiPrompt, setAiPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const newStyle = await generateEggStyle(aiPrompt);
      onConfigChange({ ...config, ...newStyle });
      setAiPrompt('');
    } catch (err) {
      setError("Failed to generate style. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
      onConfigChange(DefaultConfig);
  }

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl w-full max-w-md transition-all">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-white font-bold text-lg">Styles & Controls</h2>
        <span className="text-xs font-mono text-white/60 bg-black/20 px-2 py-1 rounded">
            {config.description || "Custom"}
        </span>
      </div>

      <form onSubmit={handleAiSubmit} className="mb-6 relative">
        <label className="block text-xs text-cyan-100 mb-2 uppercase tracking-wider font-semibold">
          AI Style Generator
        </label>
        <div className="relative flex items-center">
            <input
            type="text"
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            placeholder="e.g. 'Gold egg on royal purple background'"
            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-300 transition-all text-sm"
            disabled={isLoading}
            />
            <button 
                type="submit"
                disabled={isLoading || !aiPrompt.trim()}
                className="absolute right-2 p-1.5 bg-cyan-400 text-cyan-900 rounded-md hover:bg-cyan-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                {isLoading ? (
                    <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                        <path d="M15.98 1.804a1 1 0 0 0-1.96 0l-.24 1.192a1 1 0 0 1-.784.785l-1.192.238a1 1 0 0 0 0 1.962l1.192.238a1 1 0 0 1 .785.785l.238 1.192a1 1 0 0 0 1.962 0l.238-1.192a1 1 0 0 1 .785-.785l1.192-.238a1 1 0 0 0 0-1.962l-1.192-.238a1 1 0 0 1-.785-.785l-.238-1.192ZM6.949 5.684a1 1 0 0 0-1.898 0l-.683 2.051a1 1 0 0 1-.954.69h-2.16a1 1 0 0 0 0 1.948h2.16a1 1 0 0 1 .955.69l.683 2.052a1 1 0 0 0 1.898 0l.683-2.052a1 1 0 0 1 .955-.69h2.16a1 1 0 0 0 0-1.948h-2.16a1 1 0 0 1-.955-.69l-.683-2.051Z" />
                    </svg>
                )}
            </button>
        </div>
        {error && <p className="text-red-300 text-xs mt-2">{error}</p>}
      </form>

      <div className="space-y-4">
        <div>
            <div className="flex justify-between text-xs text-white/70 mb-1">
                <label>Animation Speed</label>
                <span>{config.animationSpeed}s</span>
            </div>
            <input 
                type="range" 
                min="0.2" 
                max="2.0" 
                step="0.1"
                value={config.animationSpeed}
                onChange={(e) => onConfigChange({ ...config, animationSpeed: parseFloat(e.target.value) })}
                className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2">
            <button 
                onClick={handleReset}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-medium rounded-lg transition-colors"
            >
                Reset to Default
            </button>
             {/* We can add a surprise button that just randomizes slightly */}
            <button 
                onClick={() => onConfigChange({
                    ...config,
                    animationSpeed: Math.max(0.2, config.animationSpeed - 0.1)
                })}
                className="px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 text-xs font-medium rounded-lg transition-colors border border-cyan-500/30"
            >
                Faster!
            </button>
        </div>
      </div>
    </div>
  );
};