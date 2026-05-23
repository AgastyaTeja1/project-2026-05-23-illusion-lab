import type { QuizQuestion, QuizState } from '@/types/illusion';
import { ILLUSIONS } from './illusions';

export function buildQuizQuestions(): QuizQuestion[] {
  return ILLUSIONS.filter((il) => il.quizQuestion).map((il) => ({
    illusionSlug: il.slug,
    illusionName: il.name,
    question: il.quizQuestion,
    options: il.quizOptions,
    correctIndex: il.quizCorrectIndex,
    explanation: il.quizExplanation,
  }));
}

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createQuizState(questions: QuizQuestion[], timePerQuestion = 15): QuizState {
  return {
    questions,
    currentIndex: 0,
    answers: new Array(questions.length).fill(null),
    timePerQuestion,
    startedAt: Date.now(),
  };
}

export function scoreQuiz(state: QuizState): {
  correct: number;
  total: number;
  percentage: number;
  grade: string;
} {
  const total = state.questions.length;
  const correct = state.answers.reduce<number>((acc, answer, i) => {
    return acc + (answer === state.questions[i].correctIndex ? 1 : 0);
  }, 0);
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  let grade = 'F';
  if (percentage >= 90) grade = 'A+';
  else if (percentage >= 80) grade = 'A';
  else if (percentage >= 70) grade = 'B';
  else if (percentage >= 60) grade = 'C';
  else if (percentage >= 50) grade = 'D';

  return { correct, total, percentage, grade };
}

export function getGradeMessage(grade: string): string {
  const messages: Record<string, string> = {
    'A+': 'Your visual system is highly resistant to illusions! Neuroscience wizard.',
    A: 'Excellent! You see through most perceptual tricks.',
    B: 'Good work — your brain is a reliable perceiver.',
    C: 'Average — your visual cortex behaves just like most humans!',
    D: 'Your brain loves to be tricked. Perfectly normal!',
    F: "Your visual system is wonderfully gullible — just like everyone else's!",
  };
  return messages[grade] ?? "Your brain is beautifully human!";
}
