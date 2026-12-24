/* @layer renderer-components @kind hook */
import { create } from 'zustand';
import type { LineWorkState } from './line-work.type';

const useLineWorkStore = create<LineWorkState>()(() => ({ sets: {} }));

export { useLineWorkStore };
