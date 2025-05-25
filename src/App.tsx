// src/App.tsx
import { useState, useEffect, useRef } from 'react';
import SplashScreen from './SplashScreen';
import Navbar from './Navbar';
import AboutMe from './AboutMe';
import { SkillsShowcase } from './Skill';
import Education from './Education';
import Contact from './Contact';
import Projects from './Projects';
import MusicPlayerDisplay, { type MusicTrack } from './MusicPlayerDisplay';
import './index.css'; // Pastikan CSS ini diimpor (untuk custom text-stroke)

// Import komponen SnakeGame
import SnakeGame from './SnakeGame';

// Import semua file audio di App.tsx
import moaviiAboveItAllAudio from './assets/audio/Moavii - Above It All.mp3';
import moaviiOnceAgainAudio from './assets/audio/Moavii - Once Again.mp3';
import aerisMovingMountainsAudio from './assets/audio/Aeris - Moving Mountains.mp3';
import pufinoEnliveningAudio from './assets/audio/Pufino - Enlivening.mp3';
import avantiRainyDayAudio from './assets/audio/Avanti - Rainy Day.mp3';

// Definisi allMusicTracks sekarang ada di App.tsx
const allMusicTracks: MusicTrack[] = [
  { id: '1', title: 'Above It All', artist: 'Moavii', cover: '', audioSrc: moaviiAboveItAllAudio },
  { id: '2', title: 'Once Again', artist: 'Moavii', cover: '', audioSrc: moaviiOnceAgainAudio },
  { id: '3', title: 'Moving Mountains', artist: 'Aeris', cover: '', audioSrc: aerisMovingMountainsAudio },
  { id: '4', title: 'Enlivening', artist: 'Pufino', cover: '', audioSrc: pufinoEnliveningAudio },
  { id: '5', title: 'Rainy Day', artist: 'Avanti', cover: '', audioSrc: avantiRainyDayAudio },
];


function App() {
  const [scrollY, setScrollY] = useState(0);
  const [showSplash, setShowSplash] = useState(true);

  const [currentPlayingTrack, setCurrentPlayingTrack] = useState<MusicTrack | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);

    if (showSplash) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.style.overflow = 'auto';
    };
  }, [showSplash]);

  useEffect(() => {
    if (audioRef.current && currentPlayingTrack) {
      audioRef.current.src = currentPlayingTrack.audioSrc;
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
      if (isMusicPlaying) {
        audioRef.current.play().catch(error => {
          console.error("Autoplay prevented in App:", error);
        });
      } else {
        audioRef.current.pause();
      }
    } else if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
    }
  }, [isMusicPlaying, currentPlayingTrack]);

  const handleSplashFinish = (playMusic: boolean) => {
    setShowSplash(false);
    if (allMusicTracks.length > 0) {
      setCurrentPlayingTrack(allMusicTracks[0]);
      if (playMusic) {
        setIsMusicPlaying(true);
      } else {
        setIsMusicPlaying(false);
      }
    } else {
      setCurrentPlayingTrack(null);
      setIsMusicPlaying(false);
    }
  };

  const handleTogglePlayPause = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        if (!currentPlayingTrack && allMusicTracks.length > 0) {
            setCurrentPlayingTrack(allMusicTracks[0]);
        }
        if (currentPlayingTrack || allMusicTracks.length > 0) {
            audioRef.current.play().catch(error => {
                console.error("Manual play prevented:", error);
            });
        }
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  const handleSkipNext = () => {
    if (allMusicTracks.length === 0) return;

    let nextTrackIndex;
    if (currentPlayingTrack) {
      const currentIndex = allMusicTracks.findIndex(track => track.id === currentPlayingTrack.id);
      let newIndex = currentIndex;
      if (allMusicTracks.length > 1) {
          while (newIndex === currentIndex) {
              newIndex = Math.floor(Math.random() * allMusicTracks.length);
          }
      } else {
          nextTrackIndex = currentIndex;
      }
      nextTrackIndex = newIndex;
    } else {
      nextTrackIndex = Math.floor(Math.random() * allMusicTracks.length);
    }

    setCurrentPlayingTrack(allMusicTracks[nextTrackIndex]);
    setIsMusicPlaying(true);
  };

  return (
    <>
      {showSplash && <SplashScreen onFinishLoading={handleSplashFinish} />}

      {!showSplash && (
        <div className="relative min-h-screen text-white font-sans overflow-x-hidden scroll-smooth">
          <audio ref={audioRef} preload="metadata" />

          <Navbar />

          <div className="fixed top-[100px] right-4 z-50">
            <MusicPlayerDisplay
              currentTrack={currentPlayingTrack || allMusicTracks.length > 0 ? allMusicTracks[0] : { id: '0', title: 'No Music', artist: 'N/A', cover: '', audioSrc: '' }}
              isPlaying={isMusicPlaying}
              onTogglePlayPause={handleTogglePlayPause}
              onSkipNext={handleSkipNext}
            />
          </div>

          {/* Latar Belakang Gradien Utama */}
          <div
            className="fixed inset-0 z-0 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, #1e0030 0%, #020005 40%, #000000 100%)',
            }}
          />

          {/* Backdrop Filter untuk Blur saat Scroll */}
          <div
            className="fixed inset-0 z-20 pointer-events-none transition-all duration-700"
            style={{
              backdropFilter: scrollY > 50 ? 'blur(24px)' : 'none',
              WebkitBackdropFilter: scrollY > 50 ? 'blur(24px)' : 'none',
            }}
          />

          {/* --- Teks Outline "PORTOFOLIO" Besar (Latar Belakang) --- */}
          {/* Menggunakan kelas custom 'text-stroke-1' dari index.css */}
          <div
            className="fixed inset-0 z-30 flex items-center justify-center pointer-events-none transition-all duration-700"
            style={{
              filter: scrollY > 50 ? 'blur(8px)' : 'none',
            }}
          >
            <h1 className="font-anton text-[15.5vw] text-transparent tracking-tight leading-none text-stroke-1 select-none pointer-events-none text-center
                           font-black">
              PORTOFOLIO
              
            </h1>
          </div>
          {/* ----------------------------------------------------- */}

          {/* ----- TEKS "PORT 20 FOLIO 25" BESAR DI BELAKANG GAME SNAKE ----- */}
          {/* Z-index 35, lebih tinggi dari "PORTOFOLIO" outline (30) tapi di bawah Snake (40) */}
          
          {/* ----------------------------------------------------------------- */}

          {/* ----- INI ADALAH PENEMPATAN GAME SNAKE ----- */}
          {/* Z-index 40, di atas teks solid "PORT 20 FOLIO 25" */}
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 flex items-center justify-center">
            <SnakeGame />
          </div>
          {/* ----------------------------------------------------------------- */}

          {/* Scrollable Content */}
          <div className="relative z-40">
            {/* Sesuaikan min-h agar ada cukup ruang di atas konten yang bisa discroll */}
            {/* Nilai ini tergantung seberapa besar game Snake dan teks di atasnya */}
            <div className="min-h-[150vh]"></div>
            <div className="relative bg-transparent">
              <div id="aboutme">
                <AboutMe />
              </div>
              <div id="projects">
                <Projects />
              </div>
              <div id="skills">
                <SkillsShowcase />
              </div>
              <div id="education">
                <Education />
              </div>
              <div id="contact">
                <Contact />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;