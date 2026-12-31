/* @layer renderer-app @kind logic */
import { create } from 'zustand';
import type { ModQuestion } from './mod-question.type';

const useModQuestions = create<{ waiting: readonly ModQuestion[] }>(() => ({ waiting: [] }));

const modQuestions = {
  ask: (question: ModQuestion): void => useModQuestions.setState(({ waiting }) => ({ waiting: [...waiting, question] })),
  next: (): void => useModQuestions.setState(({ waiting }) => ({ waiting: waiting.slice(1) })),
};

export { modQuestions, useModQuestions };
