
import React from 'react';
import { PlayerRole } from '../types';

interface StartScreenProps {
  onStart: (choice: PlayerRole) => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="text-center flex flex-col items-center gap-6">
      <h2 className="text-2xl font-semibold text-white">Welcome!</h2>
      <p className="text-slate-300 max-w-md">
        This is a game of Hand Cricket against the computer. The rules are simple: pick a number from 1 to 6. If your number matches the computer's, the batsman is out. Otherwise, the batsman's number is added to the score.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 mt-4">
        <button
          onClick={() => onStart(PlayerRole.Batting)}
          className="px-8 py-4 bg-cyan-500 text-slate-900 font-bold rounded-lg shadow-lg hover:bg-cyan-400 transform hover:-translate-y-1 transition-all duration-300 ease-in-out"
        >
          Bat First
        </button>
        <button
          onClick={() => onStart(PlayerRole.Bowling)}
          className="px-8 py-4 bg-purple-500 text-white font-bold rounded-lg shadow-lg hover:bg-purple-400 transform hover:-translate-y-1 transition-all duration-300 ease-in-out"
        >
          Bowl First
        </button>
      </div>
    </div>
  );
};

export default StartScreen;
