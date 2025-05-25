import React from 'react';

interface LoadingScreenProps {
  onStart: () => void; // Fungsi yang akan dipanggil saat tombol START diklik
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onStart }) => {
  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 animate-fadeIn">
      {/* Opsi 1: Untuk tulisan Jepang (opsional) */}
      <p className="text-white text-lg sm:text-xl md:text-2xl mb-4 tracking-widest text-opacity-50">
        読み込みステータス
      </p>

      {/* Tulisan READY */}
      <h1 className="text-purple-400 text-4xl sm:text-5xl md:text-6xl font-bold mb-8 animate-pulse">
        READY
      </h1>

      {/* Tombol START */}
      <button
        onClick={onStart}
        className="px-8 py-3 border border-white text-white text-lg tracking-wider uppercase hover:bg-white hover:text-black transition-all duration-300 mb-4"
      >
        START
      </button>

      {/* Opsi: START WITHOUT MUSIC (kalau ada fitur musik) */}
      <button
        onClick={onStart} // Atau buat fungsi lain jika ada logika khusus untuk tanpa musik
        className="text-white text-sm opacity-70 hover:opacity-100 transition-opacity duration-300"
      >
        START WITHOUT MUSIC
      </button>
    </div>
  );
};

export default LoadingScreen;