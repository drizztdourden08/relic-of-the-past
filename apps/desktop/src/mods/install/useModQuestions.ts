/* @layer renderer-app @kind hook */
import { create } from 'zustand';
import type { ModQuestion } from './mod-question.type';

const useModQuestions = create<{ waiting: readonly ModQuestion[] }>(() => ({ waiting: [] }));

export { useModQuestions };
