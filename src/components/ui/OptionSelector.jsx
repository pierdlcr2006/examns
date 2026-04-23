import React from 'react';
import { useExamStore } from '../../store/useExamStore';

export const OptionSelector = ({ questionId, options }) => {
  const selectedOption = useExamStore((state) => state.answers[questionId]);
  const setAnswer = useExamStore((state) => state.setAnswer);

  return (
    <div className="flex flex-col gap-3">
      {options.map((option) => {
        const isSelected = selectedOption === option.id;
        return (
          <button
            key={option.id}
            onClick={() => setAnswer(questionId, option.id)}
            className={`
              w-full text-left px-5 py-4 rounded-xl border text-[16px] md:text-[18px] transition-all duration-200
              ${isSelected 
                ? 'border-blue-600 bg-transparent ring-2 ring-blue-600 ring-offset-1 text-blue-900 font-bold' 
                : 'border-gray-200 bg-transparent hover:border-gray-400 text-gray-700'
              }
            `}
          >
            <span className="inline-block w-8 font-semibold text-gray-400">
              {option.id}.
            </span>
            {option.text}
          </button>
        );
      })}
    </div>
  );
};
