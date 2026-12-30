/* @layer bridge-wasm @kind logic */
import { PANE_SHARE } from '../flame-sway';
import type { Sway } from '../flame-sway';

const paneShare = ({ strength }: Sway): number => 1 + (strength - 1) * PANE_SHARE;

export { paneShare };
