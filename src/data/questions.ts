import type { Question } from '../types';

export const ALL_QUESTIONS: Question[] = [
  // Science
  {
    id: 1,
    category: 'Science',
    text: 'What is the chemical symbol for gold?',
    options: ['Go', 'Gd', 'Au', 'Ag'],
    correctIndex: 2,
    difficulty: 'easy',
  },
  {
    id: 2,
    category: 'Science',
    text: 'How many bones are in the adult human body?',
    options: ['186', '206', '216', '226'],
    correctIndex: 1,
    difficulty: 'medium',
  },
  {
    id: 3,
    category: 'Science',
    text: 'What planet is known as the Red Planet?',
    options: ['Venus', 'Jupiter', 'Saturn', 'Mars'],
    correctIndex: 3,
    difficulty: 'easy',
  },
  {
    id: 4,
    category: 'Science',
    text: 'What is the speed of light in a vacuum (approx)?',
    options: ['300,000 km/s', '150,000 km/s', '450,000 km/s', '600,000 km/s'],
    correctIndex: 0,
    difficulty: 'hard',
  },
  // History
  {
    id: 5,
    category: 'History',
    text: 'In what year did World War II end?',
    options: ['1943', '1944', '1945', '1946'],
    correctIndex: 2,
    difficulty: 'easy',
  },
  {
    id: 6,
    category: 'History',
    text: 'Who was the first President of the United States?',
    options: ['John Adams', 'Thomas Jefferson', 'Benjamin Franklin', 'George Washington'],
    correctIndex: 3,
    difficulty: 'easy',
  },
  {
    id: 7,
    category: 'History',
    text: 'The Great Wall of China was primarily built during which dynasty?',
    options: ['Tang Dynasty', 'Han Dynasty', 'Ming Dynasty', 'Qing Dynasty'],
    correctIndex: 2,
    difficulty: 'hard',
  },
  {
    id: 8,
    category: 'History',
    text: 'Which empire was ruled by Julius Caesar?',
    options: ['Greek Empire', 'Ottoman Empire', 'Roman Empire', 'Byzantine Empire'],
    correctIndex: 2,
    difficulty: 'medium',
  },
  // Technology
  {
    id: 9,
    category: 'Technology',
    text: 'What does "HTML" stand for?',
    options: [
      'HyperText Markup Language',
      'HighText Machine Language',
      'HyperText and links Markup Language',
      'Hyper Tool Multi Language',
    ],
    correctIndex: 0,
    difficulty: 'easy',
  },
  {
    id: 10,
    category: 'Technology',
    text: 'Which company developed the JavaScript programming language?',
    options: ['Microsoft', 'Apple', 'Netscape', 'Sun Microsystems'],
    correctIndex: 2,
    difficulty: 'medium',
  },
  {
    id: 11,
    category: 'Technology',
    text: 'What does "CPU" stand for?',
    options: [
      'Central Process Unit',
      'Central Processing Unit',
      'Computer Personal Unit',
      'Core Processing Unit',
    ],
    correctIndex: 1,
    difficulty: 'easy',
  },
  {
    id: 12,
    category: 'Technology',
    text: 'Which data structure operates on LIFO (Last In First Out) principle?',
    options: ['Queue', 'Tree', 'Stack', 'Heap'],
    correctIndex: 2,
    difficulty: 'medium',
  },
];

/** Returns n random questions from the full bank */
export function pickQuestions(n: number): Question[] {
  const shuffled = [...ALL_QUESTIONS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}
