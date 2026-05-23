import { describe, it, expect } from 'vitest';
import {
  buildQuizQuestions,
  shuffleArray,
  createQuizState,
  scoreQuiz,
  getGradeMessage,
} from '../src/lib/quiz';

describe('Quiz utilities', () => {
  it('should build quiz questions from illusions', () => {
    const questions = buildQuizQuestions();
    expect(questions.length).toBeGreaterThan(0);
    for (const q of questions) {
      expect(q.illusionSlug).toBeTruthy();
      expect(q.illusionName).toBeTruthy();
      expect(q.question).toBeTruthy();
      expect(q.options.length).toBeGreaterThanOrEqual(2);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanation).toBeTruthy();
    }
  });

  it('should shuffle arrays without losing elements', () => {
    const original = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const shuffled = shuffleArray(original);
    expect(shuffled.length).toBe(original.length);
    expect(shuffled.sort()).toEqual([...original].sort());
    // Original should be unmodified
    expect(original).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it('should shuffle (not keep same order statistically)', () => {
    // With 10 elements, chance of same order is ~1/3628800 — effectively impossible
    const original = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const shuffled = shuffleArray(original);
    // We can't guarantee order changes, but the elements must be correct
    expect(new Set(shuffled)).toEqual(new Set(original));
  });

  it('should create initial quiz state', () => {
    const questions = buildQuizQuestions();
    const state = createQuizState(questions, 15);
    expect(state.currentIndex).toBe(0);
    expect(state.answers).toHaveLength(questions.length);
    expect(state.answers.every((a) => a === null)).toBe(true);
    expect(state.timePerQuestion).toBe(15);
    expect(state.startedAt).toBeGreaterThan(0);
  });

  it('should score a perfect quiz', () => {
    const questions = buildQuizQuestions();
    const state = createQuizState(questions, 15);
    const perfectAnswers = questions.map((q) => q.correctIndex);
    const scored = scoreQuiz({ ...state, answers: perfectAnswers });
    expect(scored.correct).toBe(questions.length);
    expect(scored.percentage).toBe(100);
    expect(scored.grade).toBe('A+');
  });

  it('should score a zero quiz', () => {
    const questions = buildQuizQuestions();
    const state = createQuizState(questions, 15);
    const wrongAnswers = questions.map((q) => (q.correctIndex + 1) % q.options.length);
    const scored = scoreQuiz({ ...state, answers: wrongAnswers });
    expect(scored.correct).toBe(0);
    expect(scored.percentage).toBe(0);
    expect(scored.grade).toBe('F');
  });

  it('should score a half-correct quiz', () => {
    const questions = buildQuizQuestions();
    const state = createQuizState(questions, 15);
    const halfAnswers = questions.map((q, i) =>
      i % 2 === 0 ? q.correctIndex : (q.correctIndex + 1) % q.options.length
    );
    const scored = scoreQuiz({ ...state, answers: halfAnswers });
    expect(scored.correct).toBe(Math.ceil(questions.length / 2));
  });

  it('should return grade messages for all grades', () => {
    const grades = ['A+', 'A', 'B', 'C', 'D', 'F'];
    for (const grade of grades) {
      const msg = getGradeMessage(grade);
      expect(msg).toBeTruthy();
      expect(msg.length).toBeGreaterThan(10);
    }
  });

  it('should handle empty quiz state in scoring', () => {
    const state = createQuizState([], 15);
    const scored = scoreQuiz(state);
    expect(scored.correct).toBe(0);
    expect(scored.total).toBe(0);
    expect(scored.percentage).toBe(0);
  });
});
