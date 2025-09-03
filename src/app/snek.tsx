"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface Position {
  x: number;
  y: number;
}

interface GameState {
  snake: Position[];
  food: Position;
  direction: string;
  gameOver: boolean;
  score: number;
  isPlaying: boolean;
}

const GRID_SIZE = 20;
const CANVAS_SIZE = 400;

const SnakeGame = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [gameState, setGameState] = useState<GameState>({
    snake: [{ x: 10, y: 10 }],
    food: { x: 15, y: 15 },
    direction: "RIGHT",
    gameOver: false,
    score: 0,
    isPlaying: false,
  });

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateFood = useCallback((snake: Position[]): Position => {
    let newFood: Position;
    do {
      newFood = {
        x: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
        y: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
      };
    } while (
      snake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y,
      )
    );
    return newFood;
  }, []);

  const resetGame = useCallback(() => {
    const initialSnake = [{ x: 10, y: 10 }];
    setGameState({
      snake: initialSnake,
      food: generateFood(initialSnake),
      direction: "RIGHT",
      gameOver: false,
      score: 0,
      isPlaying: true,
    });
  }, [generateFood]);

  const moveSnake = useCallback(() => {
    if (gameState.gameOver || !gameState.isPlaying) return;

    setGameState((prev) => {
      const newSnake = [...prev.snake];
      const head = { ...newSnake[0] };

      // Move head based on direction
      switch (prev.direction) {
        case "UP":
          head.y -= 1;
          break;
        case "DOWN":
          head.y += 1;
          break;
        case "LEFT":
          head.x -= 1;
          break;
        case "RIGHT":
          head.x += 1;
          break;
      }

      // Check wall collision
      if (
        head.x < 0 ||
        head.x >= CANVAS_SIZE / GRID_SIZE ||
        head.y < 0 ||
        head.y >= CANVAS_SIZE / GRID_SIZE
      ) {
        return { ...prev, gameOver: true, isPlaying: false };
      }

      // Check self collision
      if (
        newSnake.some((segment) => segment.x === head.x && segment.y === head.y)
      ) {
        return { ...prev, gameOver: true, isPlaying: false };
      }

      newSnake.unshift(head);

      // Check food collision
      if (head.x === prev.food.x && head.y === prev.food.y) {
        const newFood = generateFood(newSnake);
        return {
          ...prev,
          snake: newSnake,
          food: newFood,
          score: prev.score + 10,
        };
      } else {
        newSnake.pop();
        return { ...prev, snake: newSnake };
      }
    });
  }, [gameState.gameOver, gameState.isPlaying, generateFood]);

  const handleKeyPress = useCallback(
    (e: KeyboardEvent) => {
      if (!gameState.isPlaying || gameState.gameOver) return;

      setGameState((prev) => {
        switch (e.key) {
          case "ArrowUp":
            if (prev.direction !== "DOWN") return { ...prev, direction: "UP" };
            break;
          case "ArrowDown":
            if (prev.direction !== "UP") return { ...prev, direction: "DOWN" };
            break;
          case "ArrowLeft":
            if (prev.direction !== "RIGHT")
              return { ...prev, direction: "LEFT" };
            break;
          case "ArrowRight":
            if (prev.direction !== "LEFT")
              return { ...prev, direction: "RIGHT" };
            break;
        }
        return prev;
      });
    },
    [gameState.isPlaying, gameState.gameOver],
  );

  // Game loop
  useEffect(() => {
    if (gameState.isPlaying && !gameState.gameOver) {
      gameLoopRef.current = setInterval(moveSnake, 150);
    } else {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    }

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [gameState.isPlaying, gameState.gameOver, moveSnake]);

  // Keyboard events
  useEffect(() => {
    if (isVisible) {
      document.addEventListener("keydown", handleKeyPress);
      return () => document.removeEventListener("keydown", handleKeyPress);
    }
  }, [isVisible, handleKeyPress]);

  // Canvas drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw snake
    ctx.fillStyle = "#00ff41";
    ctx.shadowColor = "#00ff41";
    ctx.shadowBlur = 10;
    gameState.snake.forEach((segment, index) => {
      if (index === 0) {
        // Snake head - brighter
        ctx.fillStyle = "#00ff41";
      } else {
        // Snake body - gradient effect
        const alpha = 1 - index * 0.1;
        ctx.fillStyle = `rgba(0, 255, 65, ${Math.max(alpha, 0.3)})`;
      }
      ctx.fillRect(
        segment.x * GRID_SIZE + 1,
        segment.y * GRID_SIZE + 1,
        GRID_SIZE - 2,
        GRID_SIZE - 2,
      );
    });

    // Draw food
    ctx.fillStyle = "#ff0080";
    ctx.shadowColor = "#ff0080";
    ctx.shadowBlur = 15;
    ctx.fillRect(
      gameState.food.x * GRID_SIZE + 2,
      gameState.food.y * GRID_SIZE + 2,
      GRID_SIZE - 4,
      GRID_SIZE - 4,
    );

    // Draw grid (subtle)
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(0, 255, 65, 0.1)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= CANVAS_SIZE / GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * GRID_SIZE, 0);
      ctx.lineTo(i * GRID_SIZE, CANVAS_SIZE);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i * GRID_SIZE);
      ctx.lineTo(CANVAS_SIZE, i * GRID_SIZE);
      ctx.stroke();
    }
  }, [gameState]);

  return (
    <>
      {/* Trigger Button - "Don't Tred On Snek" */}
      {!isVisible && (
        <button
          onClick={() => setIsVisible(true)}
          className="fixed bottom-6 left-6 z-40 bg-gradient-to-r from-yellow-400 to-green-500 hover:from-yellow-500 hover:to-green-600 text-black font-black px-4 py-3 text-sm border-4 border-black transform hover:scale-105 transition-all"
          style={{
            boxShadow: "6px 6px 0px #000000",
            fontFamily: "Unbounded, monospace, sans-serif",
            transform: "rotate(-2deg)",
          }}
        >
          🐍 DON&apos;T TRED ON SNEK 🐍
        </button>
      )}

      {/* Game Window */}
      {isVisible && (
        <div
          className="fixed bottom-6 left-6 bg-black border-4 border-green-500 shadow-2xl"
          style={{
            zIndex: 100000, // Higher than popups
            boxShadow: "0 0 30px rgba(0, 255, 65, 0.3), 8px 8px 0px #000000",
            fontFamily: "Unbounded, monospace, sans-serif",
            background: "linear-gradient(145deg, #0a0a0a, #1a1a1a)",
          }}
        >
          {/* Title Bar */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-2 flex justify-between items-center border-b-2 border-green-400">
            <div className="text-black font-black text-sm flex items-center">
              <span className="mr-2">🐍</span>
              SNEK GAME v1.337
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="bg-red-500 hover:bg-red-600 text-black font-black px-2 py-1 border-2 border-black text-xs transform hover:scale-110 transition-all"
            >
              X
            </button>
          </div>

          {/* Game Content */}
          <div className="p-4">
            {/* Score and Status */}
            <div className="flex justify-between items-center mb-3 text-green-400 font-bold">
              <div>SCORE: {gameState.score}</div>
              <div className="flex gap-2">
                {!gameState.isPlaying && !gameState.gameOver && (
                  <button
                    onClick={resetGame}
                    className="bg-green-500 hover:bg-green-600 text-black font-bold px-3 py-1 text-xs border-2 border-green-400 transform hover:scale-105 transition-all"
                  >
                    START
                  </button>
                )}
                {gameState.gameOver && (
                  <button
                    onClick={resetGame}
                    className="bg-red-500 hover:bg-red-600 text-white font-bold px-3 py-1 text-xs border-2 border-red-400 transform hover:scale-105 transition-all"
                  >
                    RESPAWN
                  </button>
                )}
              </div>
            </div>

            {/* Game Canvas */}
            <canvas
              ref={canvasRef}
              width={CANVAS_SIZE}
              height={CANVAS_SIZE}
              className="border-2 border-green-500 bg-black"
              style={{
                boxShadow: "inset 0 0 20px rgba(0, 255, 65, 0.1)",
              }}
            />

            {/* Game Over Screen */}
            {gameState.gameOver && (
              <div className="absolute inset-4 flex items-center justify-center bg-black bg-opacity-80 border-2 border-red-500">
                <div className="text-center text-red-500 font-black">
                  <div className="text-xl mb-2">SNEK IS DED! 💀</div>
                  <div className="text-sm mb-3">
                    FINAL SCORE: {gameState.score}
                  </div>
                  <button
                    onClick={resetGame}
                    className="bg-green-500 hover:bg-green-600 text-black font-bold px-4 py-2 border-2 border-green-400 transform hover:scale-105 transition-all"
                  >
                    REVIVE SNEK
                  </button>
                </div>
              </div>
            )}

            {/* Instructions */}
            <div className="mt-3 text-xs text-green-300 text-center">
              {gameState.isPlaying
                ? "USE ARROW KEYS TO CONTROL SNEK"
                : "CLICK START TO BEGIN THE SNEK ADVENTURE"}
            </div>
          </div>

          {/* Status Bar */}
          <div className="bg-gray-800 p-2 border-t-2 border-green-400 flex justify-between items-center text-xs">
            <div className="text-green-400 font-bold">
              🟢 SNEK STATUS:{" "}
              {gameState.gameOver
                ? "DED"
                : gameState.isPlaying
                  ? "ALIVE"
                  : "SLEEPING"}
            </div>
            <div className="text-green-400 font-bold">
              LENGTH: {gameState.snake.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SnakeGame;
