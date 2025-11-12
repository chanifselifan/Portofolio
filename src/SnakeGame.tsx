// src/components/SnakeGame.tsx
import React, { useRef, useEffect, useState, useCallback } from 'react';

// Tipe data untuk segmen ular dan makanan
interface Segment {
  x: number;
  y: number;
}

interface Food extends Segment {}

const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    if (typeof window === 'undefined') return 0;
    const stored = window.localStorage.getItem('snake-best-score');
    return stored ? Number(stored) : 0;
  });
  const [speedLevel, setSpeedLevel] = useState(1);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  // Parameter game
  const boxSize = 20; // Ukuran setiap "kotak" (piksel)
  const canvasWidth = 400; // Lebar kanvas (piksel)
  const canvasHeight = 400; // Tinggi kanvas (piksel)
  const baseSpeed = 170; // Kecepatan dasar (ms)
  const minSpeed = 60;
  const speedRamp = 5;
  const maxSpeedLevel = Math.floor((baseSpeed - minSpeed) / speedRamp) + 1;
  const speedProgress = Math.min(
    100,
    Math.max(0, ((speedLevel - 1) / Math.max(1, maxSpeedLevel - 1)) * 100),
  );

  // Variabel yang akan dimodifikasi di luar re-render, gunakan useRef
  const snakeRef = useRef<Segment[]>([{ x: 5, y: 5 }]); // Posisi awal ular
  const foodRef = useRef<Food>({ x: 0, y: 0 });
  const dxRef = useRef(1); // Arah X (1=kanan, -1=kiri, 0=diam)
  const dyRef = useRef(0); // Arah Y (1=bawah, -1=atas, 0=diam)
  const animationFrameIdRef = useRef<number | null>(null); // Untuk animasi halus
  const lastUpdateTimeRef = useRef(0); // Untuk pergerakan halus, melacak waktu terakhir ular bergerak
  const speedRef = useRef(baseSpeed);

  // Fungsi untuk menghasilkan posisi makanan baru
  const generateFood = useCallback(() => {
    let newFood: Food;
    const maxX = canvasWidth / boxSize;
    const maxY = canvasHeight / boxSize;
    do {
      newFood = {
        x: Math.floor(Math.random() * maxX),
        y: Math.floor(Math.random() * maxY),
      };
    } while (snakeRef.current.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    foodRef.current = newFood;
  }, [canvasWidth, canvasHeight, boxSize]);

  const updateSpeedFromScore = useCallback((nextScore: number) => {
    const rampedSpeed = Math.max(minSpeed, baseSpeed - nextScore * speedRamp);
    speedRef.current = rampedSpeed;
    const calculatedLevel = Math.min(
      maxSpeedLevel,
      Math.floor((baseSpeed - rampedSpeed) / speedRamp) + 1,
    );
    setSpeedLevel(calculatedLevel);
  }, [baseSpeed, minSpeed, speedRamp, maxSpeedLevel]);

  // Fungsi untuk menggambar ular (termasuk mata)
  const drawSnake = useCallback((ctx: CanvasRenderingContext2D) => {
    ctx.save();
    snakeRef.current.forEach((segment, index) => {
      const progress = index / Math.max(snakeRef.current.length - 1, 1);
      const hue = 160 + progress * 120;
      ctx.fillStyle = `hsl(${hue}, 80%, 55%)`;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.shadowBlur = 12;
      ctx.shadowColor = 'rgba(147, 51, 234, 0.7)';
      ctx.fillRect(segment.x * boxSize, segment.y * boxSize, boxSize, boxSize);
      ctx.strokeRect(segment.x * boxSize, segment.y * boxSize, boxSize, boxSize);

      if (index === snakeRef.current.length - 1) {
        const head = segment;
        const eyeRadius = boxSize / 8;
        const pupilRadius = eyeRadius / 2;
        const eyeOffset = boxSize / 4;

        ctx.fillStyle = 'white';
        ctx.strokeStyle = 'black';

        let eye1X: number, eye1Y: number, eye2X: number, eye2Y: number;

        if (dxRef.current === 1) { // Kanan
          eye1X = head.x * boxSize + eyeOffset;
          eye1Y = head.y * boxSize + eyeOffset;
          eye2X = head.x * boxSize + eyeOffset;
          eye2Y = head.y * boxSize + boxSize - eyeOffset;
        } else if (dxRef.current === -1) { // Kiri
          eye1X = head.x * boxSize + boxSize - eyeOffset;
          eye1Y = head.y * boxSize + eyeOffset;
          eye2X = head.x * boxSize + boxSize - eyeOffset;
          eye2Y = head.y * boxSize + boxSize - eyeOffset;
        } else if (dyRef.current === 1) { // Bawah
          eye1X = head.x * boxSize + eyeOffset;
          eye1Y = head.y * boxSize + eyeOffset;
          eye2X = head.x * boxSize + boxSize - eyeOffset;
          eye2Y = head.y * boxSize + eyeOffset;
        } else {
          eye1X = head.x * boxSize + eyeOffset;
          eye1Y = head.y * boxSize + boxSize - eyeOffset;
          eye2X = head.x * boxSize + boxSize - eyeOffset;
          eye2Y = head.y * boxSize + boxSize - eyeOffset;
        }

        ctx.beginPath();
        ctx.arc(eye1X, eye1Y, eyeRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(eye2X, eye2Y, eyeRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'black';
        ctx.beginPath();
        ctx.arc(eye1X, eye1Y, pupilRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(eye2X, eye2Y, pupilRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.restore();
  }, [boxSize]);

  // Fungsi untuk menggambar makanan
  const drawFood = useCallback((ctx: CanvasRenderingContext2D) => {
    const centerX = foodRef.current.x * boxSize + boxSize / 2;
    const centerY = foodRef.current.y * boxSize + boxSize / 2;
    const radius = boxSize / 2.3;
    const gradient = ctx.createRadialGradient(centerX, centerY, radius * 0.2, centerX, centerY, radius);
    gradient.addColorStop(0, '#f472b6');
    gradient.addColorStop(1, '#8b5cf6');
    ctx.save();
    ctx.fillStyle = gradient;
    ctx.shadowColor = '#f472b6';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }, [boxSize]);

  // Fungsi untuk membersihkan canvas
  const clearCanvas = useCallback((ctx: CanvasRenderingContext2D) => {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    const gradient = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
    gradient.addColorStop(0, '#050014');
    gradient.addColorStop(1, '#1a0030');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  }, [canvasWidth, canvasHeight]);

  const drawGrid = useCallback((ctx: CanvasRenderingContext2D) => {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= canvasWidth; x += boxSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvasHeight);
      ctx.stroke();
    }
    for (let y = 0; y <= canvasHeight; y += boxSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvasWidth, y);
      ctx.stroke();
    }
    ctx.restore();
  }, [canvasWidth, canvasHeight, boxSize]);

  // Fungsi untuk mengatur ulang game
  const resetGame = useCallback(() => {
    // Pastikan untuk membatalkan animation frame yang sedang berjalan
    if (animationFrameIdRef.current !== null) {
      cancelAnimationFrame(animationFrameIdRef.current);
      animationFrameIdRef.current = null;
    }
    snakeRef.current = [{ x: 5, y: 5 }]; // Reset posisi awal ular
    dxRef.current = 1; // Arah awal ke kanan
    dyRef.current = 0;
    setScore(0);
    updateSpeedFromScore(0);
    setGameOver(false);
    setGameStarted(false); // Penting: Kembali ke status "belum dimulai"
    generateFood(); // Hasilkan makanan baru
  }, [generateFood, updateSpeedFromScore]);

  // Fungsi Game Over
  const handleGameOver = useCallback(() => {
    setGameOver(true);
    setGameStarted(false); // Game berhenti
    if (animationFrameIdRef.current !== null) {
      cancelAnimationFrame(animationFrameIdRef.current);
      animationFrameIdRef.current = null;
    }
  }, []);

  // Fungsi untuk memindahkan ular
  const moveSnake = useCallback(() => {
    const head: Segment = {
      x: snakeRef.current[snakeRef.current.length - 1].x + dxRef.current,
      y: snakeRef.current[snakeRef.current.length - 1].y + dyRef.current,
    };

    // Cek tabrakan dengan dinding
    if (
      head.x < 0 || head.x >= canvasWidth / boxSize ||
      head.y < 0 || head.y >= canvasHeight / boxSize
    ) {
      handleGameOver();
      return;
    }

    // Cek tabrakan dengan diri sendiri (mulai dari segmen ke-4 untuk menghindari tabrakan dengan diri sendiri saat baru mulai)
    for (let i = 0; i < snakeRef.current.length - 1; i++) { // Pastikan tidak mengecek kepala dengan kepala
      if (head.x === snakeRef.current[i].x && head.y === snakeRef.current[i].y) {
        handleGameOver();
        return;
      }
    }

    snakeRef.current.push(head); // Tambahkan kepala baru

    // Jika kepala ular bertemu makanan
    if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
      setScore(prevScore => {
        const updatedScore = prevScore + 1;
        updateSpeedFromScore(updatedScore);
        return updatedScore;
      });
      generateFood();
    } else {
      snakeRef.current.shift(); // Hapus ekor jika tidak makan
    }
  }, [canvasWidth, canvasHeight, generateFood, handleGameOver, boxSize, updateSpeedFromScore]);

  useEffect(() => {
    if (score > bestScore) {
      setBestScore(score);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('snake-best-score', String(score));
      }
    }
  }, [score, bestScore]);

  // Game Loop utama menggunakan requestAnimationFrame
  const gameLoop = useCallback((timestamp: DOMHighResTimeStamp) => {
    // Hentikan loop jika game belum dimulai atau sudah game over
    if (!gameStarted || gameOver) {
      if (animationFrameIdRef.current !== null) {
        cancelAnimationFrame(animationFrameIdRef.current);
        animationFrameIdRef.current = null;
      }
      return;
    }

    const elapsed = timestamp - lastUpdateTimeRef.current;

    const currentSpeed = speedRef.current;
    // Hanya update dan gambar jika sudah waktunya berdasarkan kecepatan saat ini
    if (elapsed > currentSpeed) {
      lastUpdateTimeRef.current = timestamp - (elapsed % currentSpeed); // Sesuaikan lastUpdateTime untuk sinkronisasi
      
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      clearCanvas(ctx);
      drawGrid(ctx);
      drawFood(ctx);
      moveSnake(); // Pindahkan ular
      drawSnake(ctx); // Gambar ular di posisi baru
    }
    // Jadwalkan frame berikutnya
    animationFrameIdRef.current = requestAnimationFrame(gameLoop);
  }, [clearCanvas, drawGrid, drawFood, moveSnake, drawSnake, gameOver, gameStarted]);


  // useEffect untuk menangani input keyboard (WASD dan R)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      if (key === 'r') {
        resetGame();
        return;
      }

      const isWASD = ['w', 'a', 's', 'd'].includes(key);

      // Mulai game hanya jika belum dimulai dan tombol WASD ditekan
      if (!gameStarted && isWASD) {
        setGameStarted(true); // Ini akan memicu useEffect di bawah untuk memulai game loop
        // Tidak perlu memanggil gameLoop() di sini, useEffect akan menanganinya
        return; // Mencegah perpindahan arah ganda pada awal
      }

      // Proses input arah hanya jika game sedang berjalan dan bukan game over
      if (gameStarted && !gameOver) {
        const currentDx = dxRef.current;
        const currentDy = dyRef.current;

        switch (key) {
          case 'w': // Atas
            if (currentDy === 0) { dyRef.current = -1; dxRef.current = 0; }
            break;
          case 's': // Bawah
            if (currentDy === 0) { dyRef.current = 1; dxRef.current = 0; }
            break;
          case 'a': // Kiri
            if (currentDx === 0) { dxRef.current = -1; dyRef.current = 0; }
            break;
          case 'd': // Kanan
            if (currentDx === 0) { dxRef.current = 1; dyRef.current = 0; }
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    // Cleanup: hapus event listener saat komponen unmount
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [gameStarted, gameOver, resetGame]); // Dependensi: gameStarted, gameOver, resetGame


  // useEffect untuk menginisialisasi canvas dan memulai/menghentikan game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Saat game dimulai (gameStarted menjadi true), mulai game loop
    if (gameStarted && !gameOver && animationFrameIdRef.current === null) {
      lastUpdateTimeRef.current = performance.now(); // Inisialisasi waktu untuk game loop
      animationFrameIdRef.current = requestAnimationFrame(gameLoop);
    } else if (!gameStarted && !gameOver) {
      // Saat game belum dimulai atau baru direset, gambar kondisi awal
      clearCanvas(ctx);
      drawFood(ctx);
      drawSnake(ctx);
    } else if (gameOver && animationFrameIdRef.current !== null) {
      // Jika game over, batalkan animation frame
      cancelAnimationFrame(animationFrameIdRef.current);
      animationFrameIdRef.current = null;
    }

    // Cleanup: batalkan animation frame saat komponen unmount atau dependencies berubah
    return () => {
      if (animationFrameIdRef.current !== null) {
        cancelAnimationFrame(animationFrameIdRef.current);
        animationFrameIdRef.current = null;
      }
    };
  }, [gameStarted, gameOver, gameLoop, clearCanvas, drawFood, drawSnake]); // Dependensi: gameStarted, gameOver, gameLoop, dll.

  return (
    <div className="flex flex-col items-center justify-center p-2">
      {/* Teks "PLAY" */}
      <h2 className="text-yellow-400 text-6xl md:text-7xl font-bold tracking-wider uppercase mb-4"
          style={{
              textShadow: '6px 6px 0px #0000FF, 8px 8px 0px rgba(0,0,255,0.7), 10px 10px 0px #00008B',
              fontFamily: ' "Press Start 2P", cursive ' // Pastikan font ini terimport di CSS utama Anda
          }}>
        PLAY
      </h2>

      {/* Container untuk Canvas Game */}
      <div className="relative bg-black border-2 border-gray-700 shadow-lg p-2 rounded-lg overflow-hidden">
        <canvas
          ref={canvasRef}
          width={canvasWidth}
          height={canvasHeight}
          className="block bg-gray-900 rounded-md" // Tambahkan rounded-md untuk sudut halus di canvas
        ></canvas>
        {/* Neon HUD */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 flex flex-wrap items-center justify-center gap-3 text-white text-[11px] md:text-xs font-semibold tracking-[0.25em] uppercase">
          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15">
            Score&nbsp;{score}
          </span>
          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15">
            Best&nbsp;{bestScore}
          </span>
          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15">
            Speed&nbsp;Lv.{speedLevel}/{maxSpeedLevel}
          </span>
        </div>
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[80%] h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400"
            style={{ width: `${Math.max(8, speedProgress)}%` }}
          />
        </div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-white/80 text-[10px] md:text-xs tracking-[0.35em] uppercase">
          Neon orbs boost your speed · Press &apos;R&apos; anytime to reset
        </div>
        {/* Overlay saat game belum dimulai */}
        {!gameStarted && !gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 text-white text-center text-xl font-bold p-4 rounded-lg">
            <p>Press WASD to Launch</p>
            <p className="text-sm mt-2 text-purple-200">Each neon orb ramps the speed—stay sharp.</p>
            <p className="text-xs mt-3 tracking-[0.4em] uppercase">Press &apos;R&apos; anytime to reset</p>
          </div>
        )}
        {/* Overlay saat Game Over */}
        {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 text-white text-center text-xl font-bold p-4 rounded-lg">
                <p>GAME OVER!</p>
                <p className="text-sm mt-2 text-purple-200">You reached level {speedLevel}. Go beat that best score.</p>
                <p className="text-xs mt-3 tracking-[0.4em] uppercase">Press &apos;R&apos; to respawn</p>
            </div>
        )}
      </div>

      {/* Teks "SNAKE" */}
      <h2 className="text-yellow-400 text-6xl md:text-7xl font-bold tracking-wider uppercase mt-4"
          style={{
              textShadow: '6px 6px 0px #0000FF, 8px 8px 0px rgba(0,0,255,0.7), 10px 10px 0px #00008B',
              fontFamily: ' "Press Start 2P", cursive '
          }}>
        SNAKE
      </h2>
    </div>
  );
};

export default SnakeGame;
