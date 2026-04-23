import React from 'react';
import { useExamStore } from '../../store/useExamStore';
import { OptionSelector } from '../ui/OptionSelector';

export const ClozeTest = ({ item }) => {
  const answers = useExamStore(state => state.answers);

  return (
    <div className="flex flex-col gap-8 w-full animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="text-center md:text-left pb-4 border-b border-gray-200 mb-2">
        <h2 className="text-2xl font-bold text-gray-900">Part {item.part}</h2>
        <p className="text-gray-500 mt-1">Read the text and choose the correct word for each space.</p>
      </div>

      <div className="w-full mt-4">
        {/* The Text with missing spaces filled by state or just numbers */}
        <div className="border border-gray-200 rounded-xl p-6 md:p-8 mb-10">
          <h3 className="font-bold text-xl mb-6 text-gray-900 text-center">{item.title}</h3>
          <div className="text-lg leading-relaxed text-gray-800 flex flex-wrap items-center gap-x-1 gap-y-3">
          {item.clozeText.map((segment, i) => {
            if (segment.type === 'text') {
              return <span key={i}>{segment.content}</span>;
            } else if (segment.type === 'gap') {
              const selectedAnswerId = answers[segment.id];
              const qData = item.questions.find(q => q.id === segment.id);
              const selectedText = selectedAnswerId 
                ? qData?.options.find(o => o.id === selectedAnswerId)?.text 
                : null;
              
              return (
                <span 
                  key={i} 
                  className={`
                    inline-flex items-center justify-center px-4 py-1.5 min-w-[100px] border-b-2 font-medium mx-1
                    ${selectedText ? 'border-primary text-primary bg-primary/5' : 'border-gray-300 text-gray-400 bg-gray-50'}
                    transition-all duration-200
                  `}
                >
                  {selectedText || `(${segment.id})`}
                </span>
              );
            }
            return null;
          })}
          </div>
        </div>
        
        <div className="border-t border-gray-100 py-6"></div>

        {/* Options grid */}
        <div className="flex flex-col gap-6 mt-8">
          {item.questions.map((q, idx) => (
            <div 
              key={q.id} 
              id={`question-${q.id}`} 
              className={`flex flex-col md:flex-row md:items-center gap-4 py-4 scroll-mt-32 ${idx !== item.questions.length - 1 ? 'border-b border-gray-200 pb-8 mb-2' : ''}`}
            >
              <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center font-bold shrink-0">
                {q.id.replace('q','')}
              </div>
              <div className="flex-grow grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
                {q.options.map((option) => {
                  const isSelected = answers[q.id] === option.id;
                  return (
                    <button
                      key={option.id}
                      onClick={() => useExamStore.getState().setAnswer(q.id, option.id)}
                      className={`
                        py-3 px-4 rounded-lg border text-center transition-all duration-200 font-medium
                        ${isSelected 
                          ? 'bg-transparent border-blue-600 ring-2 ring-blue-600 text-blue-800 font-bold' 
                          : 'bg-transparent border-gray-200 text-gray-700 hover:border-gray-400'}
                      `}
                    >
                      {option.text}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
