/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../gl-passes';
import type { JoinedSources } from './joined-slot.type';

const sourceLayers = ({ surface, plan, marksAndLand, tint, marks, glass, added }: JoinedSources): readonly Layer[] =>
  [surface, plan, marksAndLand, tint, marks, glass, added].filter((layer) => layer !== null);

export { sourceLayers };
