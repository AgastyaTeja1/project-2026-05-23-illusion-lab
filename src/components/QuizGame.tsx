'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IllusionCanvas } from './IllusionCanvas';
import { buildQuizQuestions, shuffleArray, createQuizState, scoreQuiz, getGradeMessage } from '@/lib/quiz';
import { getIllusion } from '@/lib/illusions';
import type { QuizState } from '@/types/illusion';
import { cn } from '@/lib/utils';

type Props = { isDark: boolean };

const TIME_PER_Q = 15;

export function QuizGame({ isDark }: Props) {
  const [quizState, setQuizState] = useState<QuizState | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_Q);
  const [answered, setAnswered] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const startQuiz = useCallback(() => {
    const questions = shuffleArray(buildQuizQuestions());
    setQuizState(createQuizState(questions, TIME_PER_Q));
    setTimeLeft(TIME_PER_Q);
    setAnswered(null);
    setDone(false);
    setShowExplanation(false);
  }, []);

  // Timer
  useEffect(() => {
    if (!quizState || done || answered !== null) return;
    if (timeLeft <= 0) {
      handleAnswer(-1);
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  });

  const handleAnswer = useCallback(
    (optionIndex: number) => {
      if (answered !== null || !quizState) return;
      setAnswered(optionIndex);
      setShowExplanation(true);
      const newAnswers = [...quizState.answers];
      newAnswers[quizState.currentIndex] = optionIndex;
      setQuizState({ ...quizState, answers: newAnswers });
    },
    [answered, quizState]
  );

  const nextQuestion = useCallback(() => {
    if (!quizState) return;
    const nextIndex = quizState.currentIndex + 1;
    if (nextIndex >= quizState.questions.length) {
      setDone(true);
    } else {
      setQuizState({ ...quizState, currentIndex: nextIndex });
      setAnswered(null);
      setShowExplanation(false);
      setTimeLeft(TIME_PER_Q);
    }
  }, [quizState]);

  if (!quizState) {
    return (
      <div className="flex flex-col items-center gap-6 py-16">
        <div className="text-6xl">🧠</div>
        <h2 className={cn('text-2xl font-bold', isDark ? 'text-white' : 'text-slate-900')}>
          Perception Quiz
        </h2>
        <p className={cn('text-center max-w-sm', isDark ? 'text-slate-400' : 'text-slate-600')}>
          Test your brain! Answer {buildQuizQuestions().length} questions about optical illusions. You have {TIME_PER_Q}s per question.
        </p>
        <button
          onClick={startQuiz}
          className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all active:scale-95 shadow-lg shadow-orange-500/25"
        >
          Start Quiz
        </button>
      </div>
    );
  }

  if (done) {
    const score = scoreQuiz(quizState);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-6 py-12 max-w-md mx-auto text-center"
      >
        <div className="text-5xl">{score.grade === 'A+' ? '🏆' : score.percentage >= 60 ? '🎉' : '🧬'}</div>
        <h2 className={cn('text-3xl font-bold', isDark ? 'text-white' : 'text-slate-900')}>
          Grade: {score.grade}
        </h2>
        <div className={cn(
          'text-5xl font-black',
          score.percentage >= 80 ? 'text-green-500' : score.percentage >= 60 ? 'text-yellow-500' : 'text-orange-500'
        )}>
          {score.percentage}%
        </div>
        <p className={cn('text-lg', isDark ? 'text-slate-300' : 'text-slate-700')}>
          {score.correct} / {score.total} correct
        </p>
        <p className={cn('text-sm', isDark ? 'text-slate-400' : 'text-slate-500')}>
          {getGradeMessage(score.grade)}
        </p>

        {/* Results breakdown */}
        <div className="w-full space-y-2">
          {quizState.questions.map((q, i) => {
            const userAnswer = quizState.answers[i];
            const correct = userAnswer === q.correctIndex;
            return (
              <div
                key={i}
                className={cn(
                  'flex items-center gap-3 p-3 rounded-lg text-sm text-left',
                  isDark ? 'bg-white/5' : 'bg-slate-50'
                )}
              >
                <span>{correct ? '✅' : userAnswer === -1 ? '⏱' : '❌'}</span>
                <span className={cn(isDark ? 'text-slate-300' : 'text-slate-700')}>{q.illusionName}</span>
              </div>
            );
          })}
        </div>

        <button
          onClick={startQuiz}
          className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all active:scale-95"
        >
          Try Again
        </button>
      </motion.div>
    );
  }

  const q = quizState.questions[quizState.currentIndex];
  const illusion = getIllusion(q.illusionSlug);
  const progress = (quizState.currentIndex / quizState.questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-sm">
          <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
            Question {quizState.currentIndex + 1} of {quizState.questions.length}
          </span>
          <span className={cn(
            'font-mono font-bold text-base',
            timeLeft <= 5 ? 'text-red-500' : isDark ? 'text-slate-300' : 'text-slate-700'
          )}>
            ⏱ {timeLeft}s
          </span>
        </div>
        <div className={cn('h-2 rounded-full overflow-hidden', isDark ? 'bg-white/10' : 'bg-slate-200')}>
          <motion.div
            className="h-full bg-orange-500 rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        {/* Timer bar */}
        <div className={cn('h-1 rounded-full overflow-hidden', isDark ? 'bg-white/5' : 'bg-slate-100')}>
          <motion.div
            className={cn('h-full rounded-full transition-colors', timeLeft <= 5 ? 'bg-red-500' : 'bg-blue-500')}
            animate={{ width: `${(timeLeft / TIME_PER_Q) * 100}%` }}
            transition={{ duration: 0.9 }}
          />
        </div>
      </div>

      {/* Illusion preview */}
      {illusion && (
        <AnimatePresence mode="wait">
          <motion.div
            key={q.illusionSlug}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className={cn(
              'rounded-xl overflow-hidden border',
              isDark ? 'border-white/10' : 'border-slate-200'
            )}
          >
            <IllusionCanvas
              illusion={illusion}
              params={Object.fromEntries(illusion.parameters.map((p) => [p.name, p.defaultValue]))}
              reveal={false}
              isDark={isDark}
              width={560}
              height={280}
              className="w-full h-auto"
            />
          </motion.div>
        </AnimatePresence>
      )}

      {/* Question */}
      <h3 className={cn('text-lg font-semibold', isDark ? 'text-white' : 'text-slate-900')}>
        {q.question}
      </h3>

      {/* Options */}
      <div className="space-y-3">
        {q.options.map((option, idx) => {
          const isSelected = answered === idx;
          const isCorrect = idx === q.correctIndex;
          const showResult = answered !== null;
          return (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              disabled={answered !== null}
              className={cn(
                'w-full text-left px-4 py-3 rounded-xl border transition-all text-sm font-medium',
                'disabled:cursor-not-allowed',
                showResult && isCorrect
                  ? 'bg-green-500/20 border-green-500 text-green-400'
                  : showResult && isSelected && !isCorrect
                  ? 'bg-red-500/20 border-red-500 text-red-400'
                  : showResult
                  ? isDark ? 'bg-white/5 border-white/10 text-slate-500' : 'bg-slate-50 border-slate-200 text-slate-400'
                  : isDark
                  ? 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10 hover:border-white/25 active:scale-98'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 active:scale-98'
              )}
            >
              <span className="mr-2 text-xs opacity-60">{String.fromCharCode(65 + idx)}.</span>
              {option}
              {showResult && isCorrect && <span className="float-right">✓</span>}
              {showResult && isSelected && !isCorrect && <span className="float-right">✗</span>}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              'p-4 rounded-xl border text-sm leading-relaxed',
              isDark
                ? 'bg-blue-500/10 border-blue-500/30 text-slate-300'
                : 'bg-blue-50 border-blue-200 text-slate-700'
            )}
          >
            <span className="font-semibold text-blue-400 mr-2">💡 Explanation:</span>
            {q.explanation}
          </motion.div>
        )}
      </AnimatePresence>

      {answered !== null && (
        <button
          onClick={nextQuestion}
          className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all active:scale-95"
        >
          {quizState.currentIndex + 1 >= quizState.questions.length ? 'See Results' : 'Next Question →'}
        </button>
      )}
    </div>
  );
}
