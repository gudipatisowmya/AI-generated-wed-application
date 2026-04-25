import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };

export default function SnakeGame({ onScoreChange }: { onScoreChange: (score: number) => void }) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (currentSnake.some(p => p.x === newFood.x && p.y === newFood.y));
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood({ x: 5, y: 5 });
    setIsGameOver(false);
    setScore(0);
    onScoreChange(0);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Collision check
      if (prevSnake.some(p => p.x === newHead.x && p.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];
      
      // Food check
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const ns = s + 10;
          onScoreChange(ns);
          return ns;
        });
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood, onScoreChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const gameTick = setInterval(moveSnake, 150);
    return () => clearInterval(gameTick);
  }, [moveSnake]);

  return (
    <div className="relative flex flex-col items-center">
      <div 
        ref={gameRef}
        className="relative w-[400px] h-[400px] bg-black/80 neon-border overflow-hidden grid"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}
      >
        {/* Snake Rendering */}
        {snake.map((p, i) => (
          <motion.div
            key={`${i}-${p.x}-${p.y}`}
            initial={false}
            animate={{ scale: 1 }}
            className={`absolute w-[20px] h-[20px] ${i === 0 ? 'bg-neon-cyan shadow-[0_0_10px_#00f3ff]' : 'bg-neon-cyan/60'}`}
            style={{ 
              left: `${(p.x / GRID_SIZE) * 100}%`, 
              top: `${(p.y / GRID_SIZE) * 100}%`,
              borderRadius: i === 0 ? '4px' : '2px'
            }}
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="absolute w-[20px] h-[20px] bg-neon-magenta shadow-[0_0_10px_#ff00ff] rounded-full"
          style={{ 
            left: `${(food.x / GRID_SIZE) * 100}%`, 
            top: `${(food.y / GRID_SIZE) * 100}%` 
          }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm"
            >
              <h2 className="text-4xl font-press-start glitch-text mb-8" data-text={isGameOver ? "SYSTEM FAILURE" : "PAUSED"}>
                {isGameOver ? "SYSTEM FAILURE" : "PAUSED"}
              </h2>
              {isGameOver ? (
                <button 
                  onClick={resetGame}
                  className="px-6 py-2 neon-border-magenta text-neon-magenta font-press-start text-xs hover:bg-neon-magenta hover:text-black transition-all"
                >
                  REBOOT_SYSTEM
                </button>
              ) : (
                <button 
                  onClick={() => setIsPaused(false)}
                  className="px-6 py-2 neon-border text-neon-cyan font-press-start text-xs hover:bg-neon-cyan hover:text-black transition-all"
                >
                  RESUME_FEED
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 flex justify-between w-full px-2 font-vt323 text-xl tracking-[0.2em] text-neon-cyan/60 uppercase">
        <div>
          Buffer_Load: <span className="text-white">{Math.min(100, score / 10).toFixed(0)}%</span>
        </div>
        <div>
          Current_Bitrate: <span className="text-white">{score.toString().padStart(5, '0')}</span>
        </div>
      </div>
    </div>
  );
}
