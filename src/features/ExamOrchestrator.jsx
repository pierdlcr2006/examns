import React, { useEffect, useState } from 'react';
import { useExamStore } from '../store/useExamStore';
import { examSections } from '../data/mockData';
import { Header } from '../components/layout/Header';
import { NoticeQuestion } from '../components/questions/NoticeQuestion';
import { ReadingSection } from '../components/questions/ReadingSection';
import { ClozeTest } from '../components/questions/ClozeTest';
import { QuestionNavigator } from '../components/layout/QuestionNavigator';
import { ExamStatus } from '../components/layout/ExamStatus';
import { ChevronRight, ChevronLeft, CheckCircle2, AlertCircle } from 'lucide-react';

export const ExamOrchestrator = () => {
  const currentIndex = useExamStore(state => state.currentQuestionIndex);
  const setCurrentIndex = useExamStore(state => state.setCurrentQuestionIndex);
  const decrementTime = useExamStore(state => state.decrementTime);
  const isFinished = useExamStore(state => state.isFinished);
  const finishExam = useExamStore(state => state.finishExam);
  const answers = useExamStore(state => state.answers);
  const [showAlert, setShowAlert] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  
  // Timer effect
  useEffect(() => {
    if (isFinished) return;
    const interval = setInterval(() => {
      decrementTime();
    }, 1000);
    return () => clearInterval(interval);
  }, [decrementTime, isFinished]);

  const currentSection = examSections[currentIndex];
  const isLastSection = currentIndex === examSections.length - 1;

  const handleNext = () => {
    setShowAlert(false);

    if (isLastSection) {
      // Validate across all sections
      const totalQuestions = examSections.flatMap(s => s.questions);
      const unansweredQuestions = totalQuestions.filter(q => !answers[q.id]);
      
      if (unansweredQuestions.length > 0) {
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 4000);
        return;
      }

      setShowConfirmModal(true);
    } else {
      setCurrentIndex(currentIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isFinished) {
    return (
      <div className="min-h-screen flex flex-col bg-[#F9FAFB]">
        <Header />
        <main className="flex-grow flex items-center justify-center p-6">
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 max-w-lg w-full text-center flex flex-col items-center gap-6 animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-green-100 rounded-full flex justify-center items-center">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Exam Completed</h1>
            <p className="text-gray-600 text-lg">
              Your answers have been submitted successfully.
            </p>
            <button 
              className="mt-4 px-8 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors"
              onClick={() => window.location.reload()}
            >
              Start Over
            </button>
          </div>
        </main>
      </div>
    );
  }

  const renderSection = () => {
    if (!currentSection) return null;
    switch (currentSection.type) {
      case 'NoticeQuestion':
        return <NoticeQuestion item={currentSection} />;
      case 'ReadingSection':
        return <ReadingSection item={currentSection} />;
      case 'ClozeTest':
        return <ClozeTest item={currentSection} />;
      default:
        return <div>Unknown Section Type</div>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB] font-sans">
      <Header />
      
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 py-8 md:px-8 md:py-10 flex flex-col gap-8">
        <ExamStatus />
        
        <div className="flex flex-col-reverse lg:flex-row gap-6 lg:gap-12 items-start w-full justify-between">
          <div className="flex-grow w-full flex-1 flex flex-col min-h-[60vh] max-w-5xl">
            <div className="flex-grow">
              {renderSection()}
            </div>
          </div>
          
          {/* Navigation Sidebar */}
          <div className="w-full lg:w-[150px] shrink-0">
            <QuestionNavigator />
          </div>
        </div>

        {/* Inline Bottom Navigation - Full Width */}
        <div className="mt-8 pt-8 border-t border-gray-200 flex justify-between items-center w-full">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              currentIndex === 0 
                ? 'opacity-50 cursor-not-allowed bg-gray-100 text-gray-400' 
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <ChevronLeft size={20} />
            Previous
          </button>
          
          <button
            onClick={handleNext}
            className={`flex items-center gap-2 px-8 py-3 rounded-xl font-medium transition-all shadow-sm ${
              isLastSection 
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-600/20 shadow-lg' 
                : 'bg-gray-900 text-white hover:bg-gray-800'
            }`}
          >
            {isLastSection ? 'Submit Exam' : 'Next Part'}
            {!isLastSection && <ChevronRight size={20} />}
          </button>
        </div>
      </main>

      {/* Alerta flotante */}
      {showAlert && (
        <div className="fixed top-24 right-4 md:right-8 z-50 animate-in slide-in-from-top-5 fade-in duration-300">
          <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center gap-3 w-[90vw] max-w-sm border-l-4 border-l-red-500">
            <AlertCircle className="w-6 h-6 shrink-0 text-red-600" />
            <p className="font-medium text-sm md:text-base">
              Por favor, responde a todas las preguntas del examen antes de enviarlo.
            </p>
          </div>
        </div>
      )}

      {/* Modal de confirmación final */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[24px] shadow-2xl max-w-[400px] w-full p-8 animate-in zoom-in-95 slide-in-from-bottom-4 duration-300 border border-gray-200">
            
            <div className="w-20 h-20 bg-blue-50/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <div className="w-14 h-14 bg-blue-100 flex items-center justify-center rounded-full">
                <CheckCircle2 className="w-7 h-7 text-blue-600" />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center tracking-tight">Ready to Submit?</h3>
            <p className="text-gray-500 mb-8 text-center leading-relaxed">
              You are about to finish the exam. Please make sure you have reviewed all your answers as you won't be able to edit them later.
            </p>
            
            <div className="grid grid-cols-2 gap-3 w-full">
              <button 
                onClick={() => setShowConfirmModal(false)}
                className="w-full py-3.5 rounded-xl font-semibold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all active:scale-[0.98]"
              >
                Go Back
              </button>
              <button 
                onClick={() => {
                  setShowConfirmModal(false);
                  finishExam();
                }}
                className="w-full py-3.5 rounded-xl font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98]"
              >
                Submit Exam
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
