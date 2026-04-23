import React from 'react';
import { useExamStore } from '../../store/useExamStore';
import { getAllMockQuestionsCount } from '../../data/mockData';
import { Clock } from 'lucide-react';

export const ExamStatus = () => {
  const timeLeft = useExamStore((state) => state.timeLeft);
  const answers = useExamStore((state) => state.answers);
  const isFinished = useExamStore((state) => state.isFinished);
  
  const totalQuestions = getAllMockQuestionsCount();
  const answeredQuestions = Object.keys(answers).length;
  const progressPercent = Math.round((answeredQuestions / totalQuestions) * 100);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 pb-6 mb-8 border-b border-gray-200">
      {/* Progress */}
      <div className="w-full flex-grow max-w-2xl flex flex-col gap-3">
        <div className="flex justify-between font-bold text-gray-800 text-sm md:text-[15px]">
          <span>Progreso General</span>
          <span className="text-blue-600 font-bold bg-blue-50 px-3 py-0.5 rounded-full text-xs md:text-sm">{answeredQuestions} de {totalQuestions}</span>
        </div>
        <div className="w-full bg-gray-100 h-2.5 md:h-3 rounded-full overflow-hidden shadow-inner border border-gray-200">
          <div 
            className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-700 ease-out relative overflow-hidden" 
            style={{ width: `${progressPercent}%` }}
          >
            {/* Shimmer animation overlay */}
            <div className="absolute top-0 left-0 right-0 bottom-0 bg-white/20" style={{
              backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,0.15) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.15) 75%, transparent 75%, transparent)',
              backgroundSize: '1rem 1rem',
              animation: 'progress-shimmer 1s linear infinite'
            }}></div>
          </div>
        </div>
      </div>

      {/* Timer */}
      <div className={`shrink-0 flex items-center gap-2 font-mono text-xl md:text-2xl font-bold px-6 py-2.5 md:py-3 rounded-xl border shadow-sm ${timeLeft < 300 ? 'bg-red-50 text-red-600 border-red-200 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'bg-white text-gray-800 border-gray-200'}`}>
        <Clock size={24} className={timeLeft < 300 ? "animate-pulse" : "text-gray-500"} />
        {isFinished ? "00:00" : formatTime(timeLeft)}
      </div>
    </div>
  );
};
