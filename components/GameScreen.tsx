
import React from 'react';
import { GameState, BattingTeam } from '../types';
import Scoreboard from './Scoreboard';
import NumberInput from './NumberInput';
import TurnResult from './TurnResult';

interface GameScreenProps {
  gameState: GameState;
  onPlayerChoice: (choice: number) => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ gameState, onPlayerChoice }) => {
  const { 
    playerScore, 
    computerScore, 
    target, 
    currentBatter, 
    message,
    lastPlayerChoice,
    lastComputerChoice
  } = gameState;

  const inningsText = target === null ? "1st Innings" : "2nd Innings";

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="w-full bg-slate-800/50 p-4 rounded-lg text-center">
        <p className="text-lg font-semibold text-yellow-300">{inningsText}</p>
        <p className="text-slate-200 mt-1">{message}</p>
      </div>

      <Scoreboard 
        playerScore={playerScore} 
        computerScore={computerScore} 
        target={target}
        currentBatter={currentBatter}
      />
      
      {lastPlayerChoice && lastComputerChoice && (
        <TurnResult 
          playerChoice={lastPlayerChoice}
          computerChoice={lastComputerChoice}
          currentBatter={currentBatter}
        />
      )}

      <NumberInput onPlayerChoice={onPlayerChoice} />
    </div>
  );
};

export default GameScreen;
