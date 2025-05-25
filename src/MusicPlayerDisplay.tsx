// src/components/MusicPlayerDisplay.tsx
import React, { useState } from 'react';

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  cover: string;
  audioSrc: string;
}

interface MusicPlayerDisplayProps {
  currentTrack: MusicTrack | null;
  isPlaying: boolean;
  onTogglePlayPause: () => void;
  onSkipNext: () => void;
}

const MusicPlayerDisplay: React.FC<MusicPlayerDisplayProps> = ({
  currentTrack,
  isPlaying,
  onTogglePlayPause,
  onSkipNext,
}) => {
  const [isControlsVisible, setIsControlsVisible] = useState(false);

  // Debugging log untuk melihat perubahan track
  // console.log("MusicPlayerDisplay rendered. Current track:", currentTrack?.title);

  if (!currentTrack) {
    return null;
  }

  const toggleControlsVisibility = () => {
    setIsControlsVisible(!isControlsVisible);
  };

  return (
    <div
      className={`
        bg-white backdrop-blur-lg rounded-xl shadow-lg
        flex flex-col items-center justify-center
        transition-all duration-300 ease-in-out
        ${isControlsVisible ? 'p-3 w-[180px]' : 'p-[1px] w-[170px]'}
      `}
      style={{
        minHeight: isControlsVisible ? '10px' : '80px',
      }}
    >
      {/* Bagian informasi lagu (Artist dan Title) */}
      {/* Ini akan otomatis diperbarui karena `currentTrack` adalah prop dari App.tsx */}
      <h3 className="text-gray-900 text-lg font-semibold truncate w-full text-center">{currentTrack.artist}</h3>
      <p className="text-gray-600 text-sm truncate w-full text-center">{currentTrack.title}</p>

      {isControlsVisible && (
        <div className="flex items-center space-x-4 mt-3">
          <button
            onClick={onTogglePlayPause}
            className="text-gray-800 text-xl p-2 rounded-full hover:bg-gray-200 transition-colors duration-200"
          >
            {isPlaying ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </button>
          <button
            onClick={onSkipNext}
            className="text-gray-800 text-xl p-2 rounded-full hover:bg-gray-200 transition-colors duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}

      <button
        onClick={toggleControlsVisibility}
        className="text-gray-800 text-xl mt-1 p-1 rounded-full hover:bg-gray-200 transition-colors duration-200"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-5 w-5 transform transition-transform duration-300 ${isControlsVisible ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </div>
  );
};

export default MusicPlayerDisplay;