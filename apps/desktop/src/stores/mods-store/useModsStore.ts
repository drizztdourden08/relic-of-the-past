/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { ModsState } from './mods-store.type';

const useModsStore = create<ModsState>(() => ({ read: false, language: 'en', found: [], about: {}, contents: {}, crashed: null, running: [], stops: {}, values: {}, sent: {} }));

export { useModsStore };
