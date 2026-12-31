/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { ModsState } from './mods-store.type';

const useModsStore = create<ModsState>(() => ({
  asked: null, read: false, language: 'en', found: [], about: {}, contents: {}, packsOn: [], crashed: null, running: [], stops: {}, values: {}, sent: {}, hud: {},
}));

export { useModsStore };
