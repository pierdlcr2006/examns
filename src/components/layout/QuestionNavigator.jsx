import React from 'react';
import { useExamStore } from '../../store/useExamStore';
import { examSections } from '../../data/mockData';

export const QuestionNavigator = () => {
  const currentIndex = useExamStore(state => state.currentQuestionIndex);
  const setCurrentIndex = useExamStore(state => state.setCurrentQuestionIndex);
  const answers = useExamStore(state => state.answers);

  // Flatten questions
  const allQuestions = examSections.flatMap((section, sectionIdx) =>
    section.questions.map(q => ({
      ...q,
      sectionIdx,
      partName: section.part
    }))
  );

  const handleQuestionClick = (q) => {
    if (currentIndex !== q.sectionIdx) {
      setCurrentIndex(q.sectionIdx);
      setTimeout(() => {
        const el = document.getElementById(`question-${q.id}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else {
      const el = document.getElementById(`question-${q.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-transparent lg:sticky lg:top-10 lg:text-right flex flex-col lg:items-end w-full text-center">
      <h3 className="font-bold text-gray-900 mb-2 text-xl tracking-tight hidden lg:block">Secciones</h3>
      
      <div className="flex flex-row lg:flex-col gap-6 lg:gap-4 items-center lg:items-end w-full overflow-x-auto pb-4 lg:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {examSections.map((section, sIdx) => {
          const isActiveSection = currentIndex === sIdx;
          const isFullyAnswered = section.questions.every(q => answers[q.id]);
          
          return (
            <a
              key={section.id}
              href={`#`}
              onClick={(e) => {
                e.preventDefault();
                if (currentIndex !== sIdx) {
                  setCurrentIndex(sIdx);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className={`
                text-[15px] lg:text-[16px] font-medium transition-colors cursor-pointer w-max lg:w-fit shrink-0 flex items-center justify-center lg:justify-end gap-1.5 lg:gap-2
                ${isFullyAnswered ? 'text-blue-700' : 'text-gray-600 hover:text-blue-500'}
                ${isActiveSection && !isFullyAnswered ? 'text-gray-900 underline decoration-blue-500 decoration-2 underline-offset-8' : 'hover:underline underline-offset-8'}
              `}
            >
              {isFullyAnswered && (
                <svg className="w-4 h-4 lg:w-5 lg:h-5 text-blue-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
              <span className="whitespace-nowrap">Parte {section.part}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
};
