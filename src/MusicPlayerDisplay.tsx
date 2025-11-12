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
      className={`relative overflow-hidden rounded-3xl border border-white/15 shadow-[0_15px_45px_rgba(99,102,241,0.3)] transition-all duration-300 ${
        isControlsVisible ? 'w-[210px] p-4' : 'w-[180px] p-3'
      }`}
      style={{
        background: 'radial-gradient(circle at top, rgba(147,51,234,0.4), rgba(3,3,9,0.95))',
      }}
    >
      <div className="absolute inset-0 opacity-30 blur-3xl pointer-events-none bg-[radial-gradient(circle_at_center,_#a855f7,_transparent_60%)]" />
      <div className="relative flex flex-col gap-2 text-white">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.4em] text-purple-200">Now Playing</p>
            <h3 className="text-lg font-semibold leading-tight">{currentTrack.artist}</h3>
            <p className="text-sm text-white/70">{currentTrack.title}</p>
          </div>
          <span
            className={`px-2 py-1 text-[10px] rounded-full border ${
              isPlaying ? 'border-green-300 text-green-200' : 'border-white/30 text-white/60'
            }`}
          >
            {isPlaying ? 'LIVE' : 'PAUSED'}
          </span>
        </div>

        <div className="mt-2 flex items-end gap-1 h-10">
          {[...Array(8)].map((_, index) => (
            <span
              key={index}
              className="flex-1 rounded-full bg-gradient-to-t from-purple-600 via-pink-500 to-cyan-400 animate-pulse"
              style={{
                animationDelay: `${index * 0.1}s`,
                animationDuration: `${1 + index * 0.05}s`,
                height: `${12 + (index % 3) * 6}px`,
              }}
            />
          ))}
        </div>

        {isControlsVisible && (
          <div className="flex items-center justify-between mt-3">
            <button
              onClick={onTogglePlayPause}
              className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/20 transition"
            >
              {isPlaying ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-xs font-semibold tracking-wide">Pause</span>
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-xs font-semibold tracking-wide">Play</span>
                </>
              )}
            </button>
            <button
              onClick={onSkipNext}
              className="p-2 rounded-2xl border border-white/20 bg-gradient-to-r from-cyan-400/40 to-purple-500/40 hover:from-cyan-300/60 hover:to-purple-400/60 transition"
              aria-label="Skip to next track"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}

        <button
          onClick={toggleControlsVisibility}
          className="mt-2 flex items-center justify-center gap-1 text-[11px] uppercase tracking-[0.4em] text-white/70 hover:text-white transition"
        >
          {isControlsVisible ? 'Hide' : 'Show'}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-4 w-4 transform transition-transform duration-300 ${isControlsVisible ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MusicPlayerDisplay;
