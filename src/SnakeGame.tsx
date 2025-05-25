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
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  // Parameter game
  const boxSize = 20; // Ukuran setiap "kotak" (piksel)
  const canvasWidth = 400; // Lebar kanvas (piksel)
  const canvasHeight = 400; // Tinggi kanvas (piksel)
  const initialSpeed = 150; // Kecepatan awal (dalam ms)

  // Variabel yang akan dimodifikasi di luar re-render, gunakan useRef
  const snakeRef = useRef<Segment[]>([{ x: 5, y: 5 }]); // Posisi awal ular
  const foodRef = useRef<Food>({ x: 0, y: 0 });
  const dxRef = useRef(1); // Arah X (1=kanan, -1=kiri, 0=diam)
  const dyRef = useRef(0); // Arah Y (1=bawah, -1=atas, 0=diam)
  const animationFrameIdRef = useRef<number | null>(null); // Untuk animasi halus
  const lastUpdateTimeRef = useRef(0); // Untuk pergerakan halus, melacak waktu terakhir ular bergerak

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

  // Fungsi untuk menggambar ular (termasuk mata)
  const drawSnake = useCallback((ctx: CanvasRenderingContext2D) => {
    snakeRef.current.forEach((segment, index) => {
      ctx.fillStyle = 'lime';
      ctx.fillRect(segment.x * boxSize, segment.y * boxSize, boxSize, boxSize);
      ctx.strokeStyle = 'green';
      ctx.strokeRect(segment.x * boxSize, segment.y * boxSize, boxSize, boxSize);

      // Gambar mata hanya untuk kepala ular
      if (index === snakeRef.current.length - 1) {
        const head = segment;
        const eyeRadius = boxSize / 8;
        const pupilRadius = eyeRadius / 2;
        const eyeOffset = boxSize / 4; // Offset dari tepi kotak kepala

        ctx.fillStyle = 'white'; // Warna putih untuk mata
        ctx.strokeStyle = 'black'; // Outline hitam untuk mata

        let eye1X: number, eye1Y: number, eye2X: number, eye2Y: number;

        // Tentukan posisi mata berdasarkan arah kepala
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
        } else { // dyRef.current === -1 (Atas)
          eye1X = head.x * boxSize + eyeOffset;
          eye1Y = head.y * boxSize + boxSize - eyeOffset;
          eye2X = head.x * boxSize + boxSize - eyeOffset;
          eye2Y = head.y * boxSize + boxSize - eyeOffset;
        }

        // Gambar mata 1
        ctx.beginPath();
        ctx.arc(eye1X, eye1Y, eyeRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Gambar mata 2
        ctx.beginPath();
        ctx.arc(eye2X, eye2Y, eyeRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Gambar pupil
        ctx.fillStyle = 'black';
        ctx.beginPath();
        ctx.arc(eye1X, eye1Y, pupilRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(eye2X, eye2Y, pupilRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }, [boxSize]);

  // Fungsi untuk menggambar makanan
  const drawFood = useCallback((ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = 'red';
    ctx.fillRect(foodRef.current.x * boxSize, foodRef.current.y * boxSize, boxSize, boxSize);
    ctx.strokeStyle = 'darkred';
    ctx.strokeRect(foodRef.current.x * boxSize, foodRef.current.y * boxSize, boxSize, boxSize);
  }, [boxSize]);

  // Fungsi untuk membersihkan canvas
  const clearCanvas = useCallback((ctx: CanvasRenderingContext2D) => {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  }, [canvasWidth, canvasHeight]);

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
    setGameOver(false);
    setGameStarted(false); // Penting: Kembali ke status "belum dimulai"
    generateFood(); // Hasilkan makanan baru
  }, [generateFood]);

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
      setScore(prevScore => prevScore + 1);
      generateFood();
    } else {
      snakeRef.current.shift(); // Hapus ekor jika tidak makan
    }
  }, [canvasWidth, canvasHeight, generateFood, handleGameOver, boxSize]);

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

    // Hanya update dan gambar jika sudah waktunya berdasarkan initialSpeed
    if (elapsed > initialSpeed) {
      lastUpdateTimeRef.current = timestamp - (elapsed % initialSpeed); // Sesuaikan lastUpdateTime untuk sinkronisasi
      
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      clearCanvas(ctx);
      drawFood(ctx);
      moveSnake(); // Pindahkan ular
      drawSnake(ctx); // Gambar ular di posisi baru
    }
    // Jadwalkan frame berikutnya
    animationFrameIdRef.current = requestAnimationFrame(gameLoop);
  }, [clearCanvas, drawFood, moveSnake, drawSnake, gameOver, gameStarted, initialSpeed]);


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
        {/* Posisi Score di dalam container game */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-white text-center text-lg font-bold">
          Score: {score}
        </div>
        {/* Overlay saat game belum dimulai */}
        {!gameStarted && !gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 text-white text-center text-xl font-bold p-4 rounded-lg">
            <p>Press WASD to Start</p>
            <p className="text-sm mt-2">Press 'R' to Reset</p>
          </div>
        )}
        {/* Overlay saat Game Over */}
        {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 text-white text-center text-xl font-bold p-4 rounded-lg">
                <p>GAME OVER!</p>
                <p className="text-sm mt-2">Press 'R' to Restart</p>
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