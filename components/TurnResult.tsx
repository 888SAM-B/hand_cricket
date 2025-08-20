
import React from 'react';
import { BattingTeam } from '../types';

interface TurnResultProps {
  playerChoice: number;
  computerChoice: number;
  currentBatter: BattingTeam;
}

const TurnResult: React.FC<TurnResultProps> = ({ playerChoice, computerChoice }) => {
  return (
    <div className="w-full bg-slate-800/50 p-4 rounded-lg flex justify-around items-center text-center">
      <div>
        <p className="text-sm text-slate-300">Your Choice</p>
        <p className="text-3xl font-bold text-cyan-400">{playerChoice}</p>
      </div>
      <div className="text-2xl text-slate-500">vs</div>
      <div>
        <p className="text-sm text-slate-300">Computer's Choice</p>
        <p className="text-3xl font-bold text-purple-400">{computerChoice}</p>
      </div>
    </div>
  );
};

export default TurnResult;
