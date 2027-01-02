/* @layer bridge-wasm @kind logic */
import { createSlot } from '../create-slot';
import type { JoinedSlot } from './joined-slot.type';

const createJoinedSlot = (gl: WebGL2RenderingContext, isInside: boolean): JoinedSlot => ({
  ...createSlot(gl), window: null, isInside, sources: null, laid: [], changed: [], waiting: [], lit: { light: null, flash: null, lamps: null }, spares: new Map(), ahead: null, stamps: new WeakMap(), idle: 0, panes: new Map(),
});

export { createJoinedSlot };
