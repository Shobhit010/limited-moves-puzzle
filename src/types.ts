export type TileType = 'empty' | 'wall' | 'player' | 'target' | 'hole' | 'item' | 'gate' | 'button';

export interface Position {
  x: number;
  y: number;
}

export interface LevelData {
  id: number;
  name: string;
  grid: TileType[][];
  maxMoves: number;
  description?: string;
}

export type GameStatus = 'playing' | 'won' | 'lost' | 'idle';

export interface GameState {
  playerPosition: Position;
  movesRemaining: number;
  status: GameStatus;
  history: Position[];
  collectedItems: number;
  totalItems: number;
}
