import { create } from 'zustand'

export const useExamStore = create((set, get) => ({
  timeLeft: 30 * 60, // 30 minutes in seconds
  answers: {}, // { questionId: optionId }
  currentQuestionIndex: 0,
  isFinished: false,

  setAnswer: (questionId, optionId) =>
    set((state) => ({
      answers: { ...state.answers, [questionId]: optionId },
    })),

  decrementTime: () =>
    set((state) => {
      if (state.timeLeft <= 1) {
        return { timeLeft: 0, isFinished: true }
      }
      return { timeLeft: state.timeLeft - 1 }
    }),

  setCurrentQuestionIndex: (index) => set({ currentQuestionIndex: index }),

  finishExam: () => set({ isFinished: true }),
}))
