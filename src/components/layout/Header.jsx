import React from 'react';

export const Header = () => {
  return (
    <div className="flex flex-col">
      {/* Top navbar */}
      <header className="bg-white border-b border-gray-200 relative z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          {/* Logo / Title */}
          <div className="font-bold text-xl text-gray-900 tracking-tight flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/20">E</div>
            Empower Placement
          </div>
        </div>
      </header>
    </div>
  );
};
