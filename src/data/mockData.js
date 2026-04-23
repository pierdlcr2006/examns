export const examSections = [
  {
    id: 'section_1',
    part: 1,
    type: 'NoticeQuestion',
    questions: [
      {
        id: 'q1',
        noticeText: 'RECEPTION\nAnyone keeping a bicycle in this building must leave it in the bicycle parking area.',
        questionText: 'What must you do?',
        image_url: null, // Si tuviéramos una imagen iría aquí
        options: [
          { id: 'A', text: 'Leave your bicycle outside the building.' },
          { id: 'B', text: 'You can park your bicycle in your room.' },
          { id: 'C', text: 'Don\'t leave your bicycle in the building.' }
        ],
        correct_answer: 'C'
      },
      {
        id: 'q2',
        noticeText: 'AIR TRAVEL\nPassengers must be at the boarding gate 40 minutes before departure.',
        questionText: 'What does this notice mean?',
        options: [
          { id: 'A', text: 'You should arrive 40 minutes before your flight takes off.' },
          { id: 'B', text: 'The flight is delayed by 40 minutes.' },
          { id: 'C', text: 'You have 40 minutes to board the plane.' }
        ],
        correct_answer: 'A'
      }
    ]
  },
  {
    id: 'section_2',
    part: 2,
    type: 'ReadingSection',
    title: 'Surfing',
    readingText: `When you surf, you ride on a wave in the ocean. Surfers use a board to stand on. Most surfers say it is the best feeling in the world. People usually learn to surf when they are young, but you can learn at any age. You need a lot of practice to get good. You also need to be a strong swimmer because the ocean can be dangerous.
    
Some famous surfing spots are in Hawaii, Australia, and California. But you can find good waves in many other places too. It's a great way to stay fit and enjoy nature. However, you must always be careful of the weather and other people in the water.`,
    questions: [
      {
        id: 'q3',
        questionText: 'According to the text, who can learn to surf?',
        options: [
          { id: 'A', text: 'Only young people' },
          { id: 'B', text: 'People of any age' },
          { id: 'C', text: 'Only strong swimmers' }
        ],
        correct_answer: 'B'
      },
      {
        id: 'q4',
        questionText: 'Why is it important to be a strong swimmer?',
        options: [
          { id: 'A', text: 'Because surfboards are heavy' },
          { id: 'B', text: 'Because you have to swim long distances' },
          { id: 'C', text: 'Because the ocean can be dangerous' }
        ],
        correct_answer: 'C'
      }
    ]
  },
  {
    id: 'section_3',
    part: 4,
    type: 'ClozeTest',
    title: 'A New Job',
    clozeText: [
      { type: 'text', content: 'Last week, Sarah started a new job at a hospital. She is a ' },
      { type: 'gap', id: 'q5' },
      { type: 'text', content: ' and helps sick people every day. She ' },
      { type: 'gap', id: 'q6' },
      { type: 'text', content: ' up very early in the morning because her shift starts at 6 AM.' }
    ],
    questions: [
      {
        id: 'q5',
        options: [
          { id: 'A', text: 'teacher' },
          { id: 'B', text: 'nurse' },
          { id: 'C', text: 'driver' }
        ],
        correct_answer: 'B'
      },
      {
        id: 'q6',
        options: [
          { id: 'A', text: 'wakes' },
          { id: 'B', text: 'got' },
          { id: 'C', text: 'waking' }
        ],
        correct_answer: 'A'
      }
    ]
  }
];

// Helper to flat map questions for the progress bar (40 questions in total normally, here we use just our mock)
export const getAllMockQuestionsCount = () => {
  return examSections.reduce((total, section) => total + section.questions.length, 0);
};
