import React, { useState, useRef, useEffect } from 'react';
import { fetchText } from './helpers/fetchQuote';

// CONSTANT: The starting time for the countdown
const TIME_LIMIT = 30;

const App = () => {
  // --- STATE MANAGEMENT ---
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [wpm, setWpm] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [targetText, setTargetText] = useState("Loading...");
  
  // NEW: Track the exact millisecond the game started
  const [startTime, setStartTime] = useState(null);

  const inputRef = useRef(null);

  // --- HELPER: FETCH NEW QUOTE ---
  const loadNewQuote = async () => {
    const newText = await fetchText();
    setTargetText(newText);
  };

  useEffect(() => {
    loadNewQuote();
  }, []);

  // --- ENGINE 1: TIMER & WPM CALCULATOR ---
  useEffect(() => {
    let intervalId;

    // 1. Timer Countdown Logic (Runs every second)
    if (isRunning && timeLeft > 0 && userInput.length < targetText.length) {
      intervalId = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0 || userInput.length === targetText.length) {
      setIsRunning(false);
    }

    // 2. WPM Logic (Runs on every render/keystroke)
    // We use Date.now() for millisecond precision instead of the clunky 'timeLeft'
    if (isRunning && startTime) {
      const currentTime = Date.now();
      const timeElapsedSeconds = (currentTime - startTime) / 1000;
      
      // Calculate WPM only if some time has passed to prevent dividing by zero
      if (timeElapsedSeconds > 0) {
        // Net WPM: Count only the CORRECT characters
        const correctChars = userInput.split('').filter((char, index) => char === targetText[index]).length;
        
        // Formula: (CorrectChars / 5) / (Minutes)
        const wpmCalc = (correctChars / 5) / (timeElapsedSeconds / 60);
        setWpm(Math.round(wpmCalc));
      }
    }

    return () => clearInterval(intervalId);
  }, [isRunning, timeLeft, userInput, targetText, startTime]);


  // --- ENGINE 2: RESTART SHORTCUT (TAB) ---
  const restartGame = async () => {
    setIsRunning(false);
    setTimeLeft(TIME_LIMIT);
    setWpm(0);
    setUserInput("");
    setStartTime(null); // Reset the start timer
    
    setTargetText("Loading..."); 
    await loadNewQuote();
    
    if (inputRef.current) {
        inputRef.current.focus();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        restartGame();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);


  // --- EVENT HANDLER: TYPING ---
  const handleChange = (e) => {
    const value = e.target.value;
    
    // Start the game on the very first keystroke
    if (!isRunning && timeLeft === TIME_LIMIT) {
      setIsRunning(true);
      setStartTime(Date.now()); // Record the exact start time
    }
    
    setUserInput(value);
  };

  return (
    <div 
      className="min-h-screen bg-slate-900 text-slate-100 font-mono flex flex-col items-center justify-center p-5"
      onClick={() => inputRef.current && inputRef.current.focus()}
    >
      
      {/* HEADER */}
      <div className="w-full max-w-4xl flex justify-between items-end mb-12 text-slate-500">
        <h1 className="text-2xl font-bold text-yellow-500">ReactTyper</h1>
        
        <div className="flex gap-10 text-xl">
          <div className="flex flex-col items-center">
            <span className="text-sm">Time</span>
            <span className="text-slate-100">{timeLeft}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-sm">WPM</span>
            <span className="text-slate-100">{wpm}</span>
          </div>
        </div>
      </div>

      {/* GAME BOARD */}
      <div className="relative w-full max-w-4xl min-h-64 flex items-start justify-start">
        
        <input 
          ref={inputRef}
          type="text"
          className="absolute top-0 left-0 opacity-0 -z-10 w-full h-full cursor-default"
          autoFocus
          value={userInput}
          onChange={handleChange}
          disabled={timeLeft === 0 || userInput.length === targetText.length}
        />

        {/* TEXT DISPLAY */}
        <div className="text-2xl leading-relaxed break-words text-slate-500 w-full select-none">
          {targetText === "Loading..." ? (
             <span className="animate-pulse">Fetching quote...</span>
          ) : (
            targetText.split('').map((char, index) => {
              const typedChar = userInput[index];
              let colorClass = "text-slate-500"; 

              if (typedChar === undefined) {
                colorClass = "text-slate-500";
              } else if (typedChar === char) {
                colorClass = "text-slate-100";
              } else {
                colorClass = "text-red-500";
              }

              const isCurrent = index === userInput.length;
              const cursorClass = isCurrent ? "border-l-2 border-yellow-500 animate-pulse" : "";

              return (
                <span key={index} className={`${colorClass} ${cursorClass}`}>
                  {char}
                </span>
              );
            })
          )}
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-12 text-slate-600 text-sm">
        <p>Press <span className="bg-slate-800 px-2 py-1 rounded text-slate-400">Tab</span> to load a new quote</p>
      </div>

    </div>
  );
};

export default App;