import React from 'react';
import { OptionSelector } from '../ui/OptionSelector';

export const ReadingSection = ({ item }) => {
  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="text-center md:text-left pb-4 border-b border-gray-200 mb-2">
        <h2 className="text-2xl font-bold text-gray-900">Part {item.part}</h2>
        <p className="text-gray-500 mt-1">Read the text about {item.title} and answer the questions.</p>
      </div>

      <div className="flex flex-col gap-8 w-full">
        {/* Reading Text Container */}
        <div className="w-full border border-gray-200 rounded-xl p-6 md:p-8">
          <h3 className="font-bold text-xl mb-4 text-gray-900">{item.title}</h3>
          <div className="prose prose-blue max-w-none text-gray-700 leading-loose text-lg whitespace-pre-wrap">
            {item.readingText}
          </div>
        </div>

        {/* Questions Container */}
        <div className="w-full flex flex-col gap-10 mt-2">
          {item.questions.map((q, idx) => (
            <div 
              key={q.id} 
              id={`question-${q.id}`} 
              className={`question-card !mb-0 scroll-mt-32 ${idx !== item.questions.length - 1 ? 'border-b border-gray-200 pb-10' : ''}`}
            >
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-sm">
                  {idx + 1}
                </span>
                <div className="flex-grow">
                  <h3 className="text-lg font-medium text-gray-800 mb-6 leading-relaxed border border-gray-200 rounded-xl p-5">
                    {q.questionText}
                  </h3>
                  <OptionSelector questionId={q.id} options={q.options} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
