import { useState, useEffect, useRef } from 'react';
import { fetchText } from '../helpers/fetchQuote';

const TIME_LIMIT = 30;

export const useEngine = () => {
  
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [wpm, setWpm] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [targetText, setTargetText] = useState("Loading...");
  const [startTime, setStartTime] = useState(null); // High precision timer
  
  const inputRef = useRef(null);

  // 2. Actions / Helpers
  const loadNewQuote = async () => {
    const newText = await fetchText();
    setTargetText(newText);
  };

  const restartGame = async () => {
    // Reset all state to defaults
    setIsRunning(false);
    setTimeLeft(TIME_LIMIT);
    setWpm(0);
    setUserInput("");
    setStartTime(null);
    setTargetText("Loading...");
    
    
    await loadNewQuote();
    inputRef.current?.focus();
  };

  const handleChange = (e) => {
    const value = e.target.value;
    
    
    if (!isRunning && timeLeft === TIME_LIMIT) {
      setIsRunning(true);
      setStartTime(Date.now()); 
    }
    
    setUserInput(value);
  };

  

  
  useEffect(() => { loadNewQuote(); }, []);

  
  useEffect(() => {
    let intervalId;

    
    if (isRunning && timeLeft > 0 && userInput.length < targetText.length) {
      intervalId = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } 
    
    else if (timeLeft === 0 || userInput.length === targetText.length) {
      setIsRunning(false);
    }

    
    if (isRunning && startTime) {
      const timeElapsedSeconds = (Date.now() - startTime) / 1000;
      
      if (timeElapsedSeconds > 0) {
        const correctChars = userInput.split('').filter((c, i) => c === targetText[i]).length;
        // Formula: (CorrectChars / 5) / (Minutes)
        setWpm(Math.round((correctChars / 5) / (timeElapsedSeconds / 60)));
      }
    }

    return () => clearInterval(intervalId);
  }, [isRunning, timeLeft, userInput, targetText, startTime]);

  // C. Shortcut: Tab to Restart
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

  
  return {
    state: { timeLeft, wpm, userInput, targetText, isRunning },
    actions: { handleChange, restartGame },
    refs: { inputRef }
  };
};