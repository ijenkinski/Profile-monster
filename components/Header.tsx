import React from 'react';

const Header: React.FC = () => {
  const letters = ['A', 'B', 'C'];

  return (
    <header className="w-full py-6 flex justify-center" aria-label="Progress Indicator">
      <div className="flex items-center gap-2">
        {letters.map((letter) => (
          <div
            key={letter}
            className="w-10 h-10 bg-black rounded-md flex items-center justify-center text-white font-bold text-xl shadow-md"
            aria-hidden="true"
          >
            {letter}
          </div>
        ))}
      </div>
    </header>
  );
};

export default Header;
