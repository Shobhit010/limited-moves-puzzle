import { LevelData } from './types';

export const LEVELS: LevelData[] = [
  {
    id: 1,
    name: "Initiation",
    maxMoves: 5,
    description: "Reach the target. Every step counts.",
    grid: [
      ['empty', 'empty', 'empty', 'empty', 'empty'],
      ['empty', 'player', 'empty', 'empty', 'empty'],
      ['empty', 'empty', 'empty', 'empty', 'empty'],
      ['empty', 'empty', 'empty', 'target', 'empty'],
      ['empty', 'empty', 'empty', 'empty', 'empty'],
    ]
  },
  {
    id: 2,
    name: "The Bend",
    maxMoves: 6,
    description: "Navigate around the obsidian pillars.",
    grid: [
      ['empty', 'empty', 'empty', 'empty', 'empty'],
      ['player', 'empty', 'wall', 'empty', 'empty'],
      ['empty', 'empty', 'wall', 'target', 'empty'],
      ['empty', 'empty', 'empty', 'empty', 'empty'],
      ['empty', 'empty', 'empty', 'empty', 'empty'],
    ]
  },
  {
    id: 3,
    name: "Narrow Margin",
    maxMoves: 8,
    description: "Efficiency is your only ally.",
    grid: [
      ['wall', 'wall', 'wall', 'wall', 'wall'],
      ['player', 'empty', 'empty', 'empty', 'wall'],
      ['wall', 'wall', 'wall', 'empty', 'wall'],
      ['wall', 'target', 'empty', 'empty', 'wall'],
      ['wall', 'wall', 'wall', 'wall', 'wall'],
    ]
  },
  {
    id: 4,
    name: "The Void",
    maxMoves: 10,
    grid: [
      ['empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
      ['player', 'empty', 'wall', 'empty', 'empty', 'empty'],
      ['empty', 'empty', 'wall', 'empty', 'wall', 'empty'],
      ['empty', 'empty', 'empty', 'empty', 'wall', 'target'],
      ['empty', 'wall', 'empty', 'empty', 'empty', 'empty'],
      ['empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
    ]
  },
  {
    id: 5,
    name: "Precision Logic",
    maxMoves: 12,
    grid: [
      ['wall', 'wall', 'wall', 'empty', 'target', 'empty'],
      ['player', 'empty', 'empty', 'empty', 'wall', 'empty'],
      ['empty', 'wall', 'wall', 'empty', 'wall', 'empty'],
      ['empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
      ['wall', 'wall', 'wall', 'wall', 'wall', 'empty'],
      ['empty', 'empty', 'empty', 'empty', 'empty', 'empty'],
    ]
  }
];
