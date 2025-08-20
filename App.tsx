
import React, { useState, useCallback } from 'react';
import { GameStatus, PlayerRole, BattingTeam, GameState } from './types';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import GameOverScreen from './components/GameOverScreen';

const App: React.FC = () => {
  const initialState: GameState = {
    status: GameStatus.Start,
    playerRole: null,
    currentBatter: BattingTeam.Player,
    playerScore: 0,
    computerScore: 0,
    target: null,
    lastPlayerChoice: null,
    lastComputerChoice: null,
    message: "Choose to Bat or Bowl to start the game!",
    winner: null,
  };

  const [gameState, setGameState] = useState<GameState>(initialState);

  const handleStartGame = (choice: PlayerRole) => {
    const isPlayerBatting = choice === PlayerRole.Batting;
    setGameState({
      ...initialState,
      status: GameStatus.InProgress,
      playerRole: choice,
      currentBatter: isPlayerBatting ? BattingTeam.Player : BattingTeam.Computer,
      message: isPlayerBatting ? "You are batting. Choose a number from 1 to 6." : "You are bowling. Choose a number to get the computer OUT.",
    });
  };

  const handleResetGame = useCallback(() => {
    setGameState(initialState);
  }, []);

  const handlePlayerChoice = (playerChoice: number) => {
    const computerChoice = Math.floor(Math.random() * 6) + 1;

    setGameState(prevState => {
      const newState = { ...prevState };
      newState.lastPlayerChoice = playerChoice;
      newState.lastComputerChoice = computerChoice;

      if (playerChoice === computerChoice) {
        // WICKET
        newState.message = `OUT! You both chose ${playerChoice}.`;
        if (newState.currentBatter === BattingTeam.Player) {
          newState.currentBatter = BattingTeam.Computer;
          newState.target = newState.playerScore + 1;
          newState.message += ` Your final score is ${newState.playerScore}. Computer needs ${newState.target} to win.`;
        } else {
          newState.status = GameStatus.GameOver;
          newState.message += ` Computer's final score: ${newState.computerScore}.`;
          determineWinner(newState);
        }
      } else {
        // NO WICKET
        if (newState.currentBatter === BattingTeam.Player) {
          newState.playerScore += playerChoice;
          newState.message = `You scored ${playerChoice} runs.`;
        } else {
          newState.computerScore += computerChoice;
          newState.message = `Computer scored ${computerChoice} runs.`;
          if (newState.target !== null && newState.computerScore >= newState.target) {
            newState.status = GameStatus.GameOver;
            newState.message += ` Computer wins!`;
            determineWinner(newState);
          }
        }
      }
      return newState;
    });
  };
  
  const determineWinner = (state: GameState) => {
    if (state.playerScore > state.computerScore) {
      state.winner = BattingTeam.Player;
    } else if (state.computerScore > state.playerScore) {
      state.winner = BattingTeam.Computer;
    } else {
      state.winner = 'TIE';
    }
  };


  const renderContent = () => {
    switch (gameState.status) {
      case GameStatus.Start:
        return <StartScreen onStart={handleStartGame} />;
      case GameStatus.InProgress:
        return <GameScreen gameState={gameState} onPlayerChoice={handlePlayerChoice} />;
      case GameStatus.GameOver:
        return <GameOverScreen gameState={gameState} onReset={handleResetGame} />;
      default:
        return <StartScreen onStart={handleStartGame} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl mx-auto bg-slate-700/50 rounded-2xl shadow-2xl backdrop-blur-sm border border-slate-600">
        <header className="p-6 border-b border-slate-600">
          <h1 className="text-4xl font-bold text-center text-cyan-400 tracking-wider">
            Hand Cricket
          </h1>
        </header>
        <main className="p-6">
          {renderContent()}
        </main>
      </div>
       <footer className="text-center mt-8 text-slate-500 text-sm">
        <p>Built with React & Tailwind CSS</p>
      </footer>
    </div>
  );
};

export default App;
