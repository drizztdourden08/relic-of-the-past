/* @layer renderer-components @kind hook */
import { create } from 'zustand';
import type { UnkeptState } from './kept-text.type';

const useUnkeptStore = create<UnkeptState>()(() => ({ keys: [] }));

export { useUnkeptStore };
