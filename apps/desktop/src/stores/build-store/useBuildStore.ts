/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { BuildStore } from './build-store.type';

const useBuildStore = create<BuildStore>()(() => ({ info: null }));

export { useBuildStore };
