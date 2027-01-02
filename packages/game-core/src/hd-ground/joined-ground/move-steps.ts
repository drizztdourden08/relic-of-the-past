/* @layer bridge-wasm @kind logic */
import { copyMoved } from '../../shadow-casting/gl-passes';
import type { LayerName } from '../ground-bake';
import type { BakeMove } from './create-joined-bake.type';
import { emptyNumbers } from './empty-numbers';
import type { JoinedGround } from './joined-ground.type';
import { partUploads } from './part-uploads';

const moveSteps = ({ gl, from, to, before }: BakeMove, { window, parts }: JoinedGround): (() => void)[] => {
  const across = window.left - before.left, down = window.top - before.top, { width, height } = to;
  const clear = (): void => {
    for (const [texture, isWide] of [[to.kinds, false], [to.entries, false], [to.clean, false], [to.wallInks, false], [to.surface, true]] as const) emptyNumbers(gl, { width, height, isWide }, texture);
  };
  const copies = (Object.keys(from.layers) as LayerName[]).filter((name) => from.layers[name].width > 1).map((name) => () => { copyMoved(gl, from.layers[name], to.layers[name], { across, down }); });
  return [clear, ...copies, ...parts.flatMap((part) => partUploads(gl, to, part, { window }))];
};

export { moveSteps };
