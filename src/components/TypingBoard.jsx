import React from 'react';

const TypingBoard = ({ targetText, userInput, onChange, timeLeft, inputRef }) => {
  
  
  const getCharClass = (char, index) => {
    const typedChar = userInput[index];
    const isCurrent = index === userInput.length;
    
    let colorClass = "text-slate-500"; 
    
    if (typedChar === char) {
      colorClass = "text-slate-100";  
    } else if (typedChar !== undefined) {
      colorClass = "text-red-500";    
    }

    
    if (isCurrent) {
        return `${colorClass} border-l-2 border-yellow-500 animate-pulse`;
    }
    return colorClass;
  };

  return (
    <div className="relative w-full max-w-4xl min-h-64 flex items-start justify-start">
      
      {}
      <input 
        ref={inputRef}
        type="text"
        className="absolute top-0 left-0 opacity-0 -z-10 w-full h-full cursor-default"
        autoFocus
        value={userInput}
        onChange={onChange}
        
        disabled={timeLeft === 0 || userInput.length === targetText.length}
      />

      {}
      <div className="text-2xl leading-relaxed break-words text-slate-500 w-full select-none">
        {targetText === "Loading..." ? (
           <span className="animate-pulse">Fetching quote...</span>
        ) : (
          targetText.split('').map((char, index) => (
            <span key={index} className={getCharClass(char, index)}>
              {char}
            </span>
          ))
        )}
      </div>
    </div>
  );
};

export default TypingBoard;