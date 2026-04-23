import React from 'react';
import { OptionSelector } from '../ui/OptionSelector';
import { Image as ImageIcon } from 'lucide-react';

export const NoticeQuestion = ({ item }) => {
  return (
    <div className="flex flex-col gap-8 w-full animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="text-center md:text-left pb-4 border-b border-gray-200 mb-2">
        <h2 className="text-2xl font-bold text-gray-900">Part {item.part}</h2>
        <p className="text-gray-500 mt-1">Read the notice and answer the questions.</p>
      </div>

      {item.questions.map((q, idx) => (
        <div 
          key={q.id} 
          id={`question-${q.id}`} 
          className={`question-card flex flex-col gap-8 scroll-mt-32 w-full ${idx !== item.questions.length - 1 ? 'border-b border-gray-200 pb-12' : ''}`}
        >
          {/* Notice Container */}
          <div className="w-full py-6 md:py-10 flex flex-col items-center justify-center min-h-[160px] relative overflow-hidden">
            {q.image_url ? (
              <img src={q.image_url} alt="Notice sign" className="w-full h-full object-contain absolute inset-0" />
            ) : (
              <div className="text-center p-8 border border-gray-200 rounded-xl w-full max-w-2xl">
                <ImageIcon className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                <p className="font-bold text-lg md:text-xl text-gray-800 whitespace-pre-wrap leading-snug">
                  {q.noticeText}
                </p>
              </div>
            )}
          </div>
          
          {/* Question and Options */}
          <div className="w-full flex flex-col gap-6">
            <h3 className="text-xl font-medium text-gray-800 leading-relaxed border border-gray-200 rounded-xl p-5 mb-2">
              {q.questionText}
            </h3>
            <OptionSelector questionId={q.id} options={q.options} />
          </div>
        </div>
      ))}
    </div>
  );
};
