/* @layer bridge-wasm @kind logic */
import type { Layer } from '../../gl-passes';
import type { JoinedSlot, LayerToMove } from './joined-slot.type';

const layersToMove = ({ sources, layers, lit }: JoinedSlot): readonly LayerToMove[] => {
  if (!sources) return [];
  const { surface, plan, marksAndLand, tint, marks, glass, added } = sources, flat = marks ? [marks, glass, added] : [tint];
  const colors = (all: readonly (Layer | null)[]): LayerToMove[] => all.flatMap((layer) => (layer ? [{ layer, sort: 'colors' }] : []));
  const baked: LayerToMove[] = lit.light ? [...colors([layers.light, layers.tint]), ...(layers.shade ? [{ layer: layers.shade, sort: 'heights' as const }] : [])] : [];
  return [{ layer: surface, sort: 'heights' }, { layer: plan, sort: 'heights' }, ...(marks ? [] : [{ layer: marksAndLand, sort: 'colors' as const, halves: 2 }]), ...colors(flat), ...baked];
};

export { layersToMove };
