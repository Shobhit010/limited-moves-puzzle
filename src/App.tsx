/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw, 
  Undo2, 
  Target, 
  CircleAlert, 
  CheckCircle2,
  Trophy,
  ArrowRight
} from 'lucide-react';
import { LEVELS } from './levels';
import { usePuzzle } from './hooks/usePuzzle';
import { TileType } from './types';

export default function App() {
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const currentLevel = LEVELS[currentLevelIdx];
  const { state, move, undo, reset } = usePuzzle(currentLevel);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (state.status !== 'playing') return;
      switch (e.key) {
        case 'ArrowUp': move(0, -1); break;
        case 'ArrowDown': move(0, 1); break;
        case 'ArrowLeft': move(-1, 0); break;
        case 'ArrowRight': move(1, 0); break;
        case 'z': if (e.metaKey || e.ctrlKey) undo(); break;
        case 'r': reset(); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [move, undo, reset, state.status]);

  const nextLevel = () => {
    if (currentLevelIdx < LEVELS.length - 1) {
      setCurrentLevelIdx(prev => prev + 1);
      reset();
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 selection:bg-mint-500/30">
      {/* Header */}
      <header className="w-full max-w-md mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-sm font-medium tracking-widest uppercase opacity-40 mb-1">
            Level {currentLevel.id}
          </h1>
          <h2 className="text-2xl font-semibold tracking-tight">
            {currentLevel.name}
          </h2>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={undo}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 active:scale-95 transition-all text-white/60 hover:text-white"
            title="Undo (Ctrl+Z)"
          >
            <Undo2 size={20} />
          </button>
          <button 
            onClick={reset}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 active:scale-95 transition-all text-white/60 hover:text-white"
            title="Reset (R)"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="w-full max-w-md mb-6 grid grid-cols-2 gap-4">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center relative overflow-hidden group">
          <span className="text-[10px] uppercase tracking-wider opacity-40 font-bold mb-1">Moves Remaining</span>
          <motion.span 
            key={state.movesRemaining}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={`text-4xl font-mono font-bold ${state.movesRemaining <= 2 ? 'text-rose-400' : 'text-white'}`}
          >
            {state.movesRemaining}
          </motion.span>
          {state.movesRemaining <= 2 && (
            <motion.div 
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute inset-0 bg-rose-500/10 pointer-events-none"
            />
          )}
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center">
          <span className="text-[10px] uppercase tracking-wider opacity-40 font-bold mb-1">Efficiency</span>
          <span className="text-4xl font-mono font-bold text-emerald-400">
            {Math.round((state.movesRemaining / currentLevel.maxMoves) * 100)}%
          </span>
        </div>
      </div>

      {/* Grid */}
      <div 
        className="relative bg-white/5 p-4 rounded-[2rem] border border-white/10 shadow-2xl"
        id="puzzle-board"
      >
        <div 
          className="grid gap-2"
          style={{ 
            gridTemplateColumns: `repeat(${currentLevel.grid[0].length}, minmax(0, 1fr))`,
            width: 'fit-content'
          }}
        >
          {currentLevel.grid.map((row, y) => (
            row.map((tile, x) => (
              <Tile 
                key={`${x}-${y}`} 
                type={tile} 
                isPlayer={state.playerPosition.x === x && state.playerPosition.y === y} 
                status={state.status}
              />
            ))
          ))}
        </div>

        {/* Overlays */}
        <AnimatePresence>
          {state.status === 'won' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0A0A0B]/90 backdrop-blur-sm rounded-[2rem] p-8 text-center"
            >
              <div className="bg-emerald-500/20 p-4 rounded-full mb-4">
                <Trophy className="text-emerald-400" size={48} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Objective Optimized</h3>
              <p className="text-white/60 text-sm mb-8">
                You reached the target with {state.movesRemaining} moves to spare. Precision achieved.
              </p>
              <button 
                onClick={nextLevel}
                className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-4 rounded-2xl transition-all active:scale-95"
              >
                Proceed to Level {currentLevel.id + 1}
                <ArrowRight size={20} />
              </button>
            </motion.div>
          )}

          {state.status === 'lost' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-rose-500/10 backdrop-blur-md rounded-[2rem] p-8 text-center"
            >
              <div className="bg-rose-500/20 p-4 rounded-full mb-4">
                <CircleAlert className="text-rose-400" size={48} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Moves Exhausted</h3>
              <p className="text-white/60 text-sm mb-8">
                The path was too long. Re-calculate your strategy.
              </p>
              <button 
                onClick={reset}
                className="w-full flex items-center justify-center gap-2 bg-white text-black font-bold py-4 rounded-2xl transition-all active:scale-95 hover:bg-white/90"
              >
                Try Again
                <RotateCcw size={20} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Instructions */}
      <footer className="mt-12 text-center">
        <div className="flex gap-4 items-center opacity-30 text-xs font-medium uppercase tracking-[0.2em]">
          <span>WASD / Arrows to Move</span>
          <span className="w-1 h-1 rounded-full bg-white/50" />
          <span>R to Reset</span>
          <span className="w-1 h-1 rounded-full bg-white/50" />
          <span>Cmd+Z to Undo</span>
        </div>
      </footer>

      {/* Ambient Effect */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}

function Tile({ type, isPlayer, status }: { type: TileType, isPlayer: boolean, status: string }) {
  return (
    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center">
      {/* Base Grid Decoration */}
      <div className="absolute inset-0 border border-white/[0.03] rounded-lg" />
      
      {/* Obstacles & Targets */}
      {type === 'wall' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full h-full bg-white/10 rounded-xl shadow-inner flex items-center justify-center"
        >
          <div className="w-1/2 h-1/2 border-2 border-white/5 rounded-md" />
        </motion.div>
      )}

      {type === 'target' && (
        <div className="w-3/4 h-3/4 border-2 border-emerald-500/40 rounded-2xl flex items-center justify-center overflow-hidden">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.4, 0.8, 0.4] 
            }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1/2 h-1/2 bg-emerald-500/20 rounded-full blur-md"
          />
          <Target className="absolute text-emerald-400 opacity-80" size={24} />
        </div>
      )}

      {/* Player Character */}
      {isPlayer && (
        <motion.div 
          layoutId="player"
          className={`z-10 w-4/5 h-4/5 rounded-2xl shadow-xl flex items-center justify-center transition-colors duration-300 ${
            status === 'won' ? 'bg-emerald-400' : status === 'lost' ? 'bg-rose-400' : 'bg-white'
          }`}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        >
          <div className="w-1/3 h-1/3 bg-black/20 rounded-full" />
        </motion.div>
      )}
    </div>
  );
}
