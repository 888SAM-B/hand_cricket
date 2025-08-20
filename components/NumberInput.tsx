
import React from 'react';

interface NumberInputProps {
  onPlayerChoice: (choice: number) => void;
}

const NumberButton: React.FC<{ number: number; onClick: (num: number) => void }> = ({ number, onClick }) => (
  <button
    onClick={() => onClick(number)}
    className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center text-2xl font-bold bg-slate-600 rounded-full shadow-md hover:bg-cyan-500 hover:text-slate-900 transition-all duration-200 transform hover:scale-110"
  >
    {number}
  </button>
);


const NumberInput: React.FC<NumberInputProps> = ({ onPlayerChoice }) => {
  const numbers = [1, 2, 3, 4, 5, 6];

  return (
    <div className="mt-4">
      <p className="text-center text-slate-300 mb-4">Choose your number</p>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
        {numbers.map((num) => (
          <NumberButton key={num} number={num} onClick={onPlayerChoice} />
        ))}
      </div>
    </div>
  );
};

export default NumberInput;
