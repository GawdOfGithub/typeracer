import React from 'react';
import { useEngine } from './hooks/useEngine';
import Results from './components/Results';
import TypingBoard from './components/TypingBoard';

const App = () => {
  
  const { state, actions, refs } = useEngine();
  const { timeLeft, wpm, userInput, targetText } = state;
  const { handleChange } = actions;
  const { inputRef } = refs;

  
  return (
    <div 
      className="min-h-screen bg-slate-900 text-slate-100 font-mono flex flex-col items-center justify-center p-5"
      
      onClick={() => inputRef.current && inputRef.current.focus()}
    >
      
      {}
      <Results timeLeft={timeLeft} wpm={wpm} />

      <TypingBoard 
        targetText={targetText}
        userInput={userInput}
        onChange={handleChange}
        timeLeft={timeLeft}
        inputRef={inputRef}
      />

      {}
      <div className="mt-12 text-slate-600 text-sm">
        <p>Press <span className="bg-slate-800 px-2 py-1 rounded text-slate-400">Tab</span> to restart</p>
      </div>

    </div>
  );
};

export default App;