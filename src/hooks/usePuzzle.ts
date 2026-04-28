import { useState, useCallback, useEffect } from 'react';
import { GameState, Position, LevelData, GameStatus } from '../types';

export function usePuzzle(level: LevelData) {
  const findItem = (grid: string[][], type: string): Position => {
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[y].length; x++) {
        if (grid[y][x] === type) return { x, y };
      }
    }
    return { x: 0, y: 0 };
  };

  const initialState: GameState = {
    playerPosition: findItem(level.grid, 'player'),
    movesRemaining: level.maxMoves,
    status: 'playing',
    history: [],
    collectedItems: 0,
    totalItems: 0, // Expandable later
  };

  const [state, setState] = useState<GameState>(initialState);

  const reset = useCallback(() => {
    setState({
      ...initialState,
      playerPosition: findItem(level.grid, 'player'),
      movesRemaining: level.maxMoves,
    });
  }, [level]);

  const move = useCallback((dx: number, dy: number) => {
    setState(prev => {
      if (prev.status !== 'playing') return prev;

      const nextPos = { x: prev.playerPosition.x + dx, y: prev.playerPosition.y + dy };

      // Bounds check
      if (
        nextPos.y < 0 || 
        nextPos.y >= level.grid.length || 
        nextPos.x < 0 || 
        nextPos.x >= level.grid[0].length
      ) return prev;

      const targetTile = level.grid[nextPos.y][nextPos.x];

      // Collision check
      if (targetTile === 'wall') return prev;

      const newMoves = prev.movesRemaining - 1;
      let newStatus: GameStatus = 'playing';

      if (targetTile === 'target') {
        newStatus = 'won';
      } else if (newMoves === 0) {
        newStatus = 'lost';
      }

      return {
        ...prev,
        playerPosition: nextPos,
        movesRemaining: newMoves,
        status: newStatus,
        history: [...prev.history, prev.playerPosition]
      };
    });
  }, [level]);

  const undo = useCallback(() => {
    setState(prev => {
      if (prev.history.length === 0 || prev.status !== 'playing') return prev;
      
      const lastPos = prev.history[prev.history.length - 1];
      return {
        ...prev,
        playerPosition: lastPos,
        movesRemaining: prev.movesRemaining + 1,
        history: prev.history.slice(0, -1)
      };
    });
  }, []);

  return { state, move, undo, reset };
}
