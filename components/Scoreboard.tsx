
import React from 'react';
import { BattingTeam } from '../types';

interface ScoreboardProps {
  playerScore: number;
  computerScore: number;
  target: number | null;
  currentBatter: BattingTeam;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ playerScore, computerScore, target, currentBatter }) => {
  const isPlayerBatting = currentBatter === BattingTeam.Player;
  const isComputerBatting = currentBatter === BattingTeam.Computer;

  return (
    <div className="w-full grid grid-cols-2 gap-4 text-center">
      <div className={`p-4 rounded-lg ${isPlayerBatting ? 'bg-green-500/30 border-2 border-green-400' : 'bg-slate-800/50'}`}>
        <p className="text-sm text-slate-300 uppercase tracking-widest">You</p>
        <p className="text-4xl font-bold text-white">{playerScore}</p>
        {isPlayerBatting && <p className="text-xs text-green-300 animate-pulse">Batting</p>}
      </div>
      <div className={`p-4 rounded-lg ${isComputerBatting ? 'bg-red-500/30 border-2 border-red-400' : 'bg-slate-800/50'}`}>
        <p className="text-sm text-slate-300 uppercase tracking-widest">Computer</p>
        <p className="text-4xl font-bold text-white">{computerScore}</p>
        {isComputerBatting && <p className="text-xs text-red-300 animate-pulse">Batting</p>}
      </div>
      {target !== null && (
        <div className="col-span-2 mt-2 bg-slate-800/50 p-3 rounded-lg">
          <p className="text-lg font-semibold text-cyan-300">Target: {target}</p>
        </div>
      )}
    </div>
  );
};

export default Scoreboard;
