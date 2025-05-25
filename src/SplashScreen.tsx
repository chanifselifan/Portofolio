// src/SplashScreen.tsx
import React, { useState, useEffect } from 'react';

interface SplashScreenProps {
  onFinishLoading: (playMusic: boolean) => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinishLoading }) => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleStart = () => {
    onFinishLoading(true);
  };

  const handleStartWithoutMusic = () => {
    console.log("Starting without music...");
    onFinishLoading(false);
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center min-h-screen text-white overflow-hidden
                 bg-black
                 bg-[radial-gradient(at_bottom_left,_var(--tw-gradient-stops))]
                 from-transparent via-transparent to-purple-800/20
                 bg-no-repeat bg-cover
                 "
    >
      <p
        className="absolute top-[35%] text-2xl sm:text-3xl text-purple-400 opacity-90 animate-fadeIn"
        style={{ fontFamily: 'AksaraJawa, sans-serif' }}
      >
        ꦮꦶꦭꦸꦗꦼꦁꦫꦮꦸꦃ
      </p>

      {isReady && (
        <div className="flex flex-col items-center mt-10">
          <h1 className="text-5xl font-bold tracking-widest animate-pulse-once">
            READY
          </h1>
          <div className="mt-8 flex flex-col items-center space-y-4">
            <button
              onClick={handleStart}
              className="px-8 py-3 border border-white text-white uppercase text-sm tracking-wide hover:bg-white hover:text-black transition-colors duration-300"
            >
              Start
            </button>
            <button
              onClick={handleStartWithoutMusic}
              className="text-xs text-gray-400 hover:text-white transition-colors duration-300"
            >
              Start without music
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SplashScreen;