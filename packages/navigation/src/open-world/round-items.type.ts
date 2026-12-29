/* @layer bridge-wasm @kind types */
import type { FIELDS_OF_ITEM } from './round-items.constants';

type RoundItem = keyof typeof FIELDS_OF_ITEM;

export type { RoundItem };
