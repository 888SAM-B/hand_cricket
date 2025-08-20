
import React from 'react';
import { GameState, BattingTeam } from '../types';

interface GameOverScreenProps {
  gameState: GameState;
  onReset: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ gameState, onReset }) => {
  const { winner, playerScore, computerScore } = gameState;

  let resultMessage: string;
  let resultColor: string;

  if (winner === BattingTeam.Player) {
    resultMessage = "Congratulations, You Won!";
    resultColor = "text-green-400";
  } else if (winner === BattingTeam.Computer) {
    resultMessage = "Computer Won. Better luck next time!";
    resultColor = "text-red-400";
  } else {
    resultMessage = "It's a Tie!";
    resultColor = "text-yellow-400";
  }

  return (
    <div className="text-center flex flex-col items-center gap-6">
      <h2 className={`text-3xl font-bold ${resultColor}`}>{resultMessage}</h2>
      <div className="text-lg text-slate-200">
        <p>Final Score:</p>
        <p>Your Score: <span className="font-bold text-white">{playerScore}</span></p>
        <p>Computer's Score: <span className="font-bold text-white">{computerScore}</span></p>
      </div>
      <button
        onClick={onReset}
        className="mt-4 px-8 py-4 bg-cyan-500 text-slate-900 font-bold rounded-lg shadow-lg hover:bg-cyan-400 transform hover:-translate-y-1 transition-all duration-300 ease-in-out"
      >
        Play Again
      </button>
    </div>
  );
};

export default GameOverScreen;
