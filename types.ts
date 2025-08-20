
export enum GameStatus {
  Start,
  InProgress,
  GameOver,
}

export enum PlayerRole {
  Batting,
  Bowling,
}

export enum BattingTeam {
  Player,
  Computer
}

export interface GameState {
  status: GameStatus;
  playerRole: PlayerRole | null;
  currentBatter: BattingTeam;
  playerScore: number;
  computerScore: number;
  target: number | null;
  lastPlayerChoice: number | null;
  lastComputerChoice: number | null;
  message: string;
  winner: BattingTeam | 'TIE' | null;
}
