/* @layer renderer-stores @kind constants */
import type { HideStore } from './hide-store.type';

const HIDE_ROUND_AT_REST: Pick<HideStore, 'piece' | 'clues' | 'warmth' | 'revealed' | 'fault' | 'putBack' | 'close'> = {
  piece: null, clues: {}, warmth: 'same', revealed: null, fault: null, putBack: 0, close: 0,
};

const HIDE_STORE_AT_REST: HideStore = {
  ...HIDE_ROUND_AT_REST, me: null, isIn: false, table: null, game: null, problem: null, isLoading: false,
};

export { HIDE_ROUND_AT_REST, HIDE_STORE_AT_REST };
