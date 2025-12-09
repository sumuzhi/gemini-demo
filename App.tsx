import React, { useState } from 'react';
import { EggAnimation } from './components/EggAnimation';
import { ControlPanel } from './components/ControlPanel';
import { AnimationConfig, DefaultConfig } from './types';

export default function App() {
  const [config, setConfig] = useState<AnimationConfig>(DefaultConfig);
  const [showControls, setShowControls] = useState(true);

  return (
    <div className="relative w-screen h-screen overflow-hidden flex flex-col items-center justify-center transition-colors duration-500"
         style={{ backgroundColor: config.backgroundColor }}>
      
      {/* Main Canvas Area */}
      <main className="flex-grow flex items-center justify-center w-full relative">
         <EggAnimation config={config} />
      </main>

      {/* Floating Controls Toggle */}
      <div className="absolute top-4 right-4 z-50">
        <button 
          onClick={() => setShowControls(!showControls)}
          className="bg-white/20 hover:bg-white/40 backdrop-blur-md text-white rounded-full p-2 transition-all"
          title="Toggle Controls"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
          </svg>
        </button>
      </div>

      {/* Control Panel */}
      {showControls && (
        <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-center z-40 pointer-events-none">
          <div className="pointer-events-auto">
             <ControlPanel config={config} onConfigChange={setConfig} />
          </div>
        </div>
      )}
    </div>
  );
}