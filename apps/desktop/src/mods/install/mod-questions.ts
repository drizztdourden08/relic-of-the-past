/* @layer renderer-app @kind logic */
import type { ModQuestion } from './mod-question.type';
import { useModQuestions } from './useModQuestions';

const modQuestions = {
  ask: (question: ModQuestion): void => useModQuestions.setState(({ waiting }) => ({ waiting: [...waiting, question] })),
  next: (): void => useModQuestions.setState(({ waiting }) => ({ waiting: waiting.slice(1) })),
};

export { modQuestions };
