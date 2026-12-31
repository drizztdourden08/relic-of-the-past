/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { LINK_CAST } from '../../shadow-casting/moving-lights/moving-lights.constants';
import { LINK_LAMP } from './ground-spikes.constants';
import type { SpikeLamp } from './ground-spikes.type';

const linkLamp = ({ room, casts }: Pick<CoreLightFrame, 'room' | 'casts'>, view: readonly [x: number, y: number]): SpikeLamp[] => {
  const link = room?.hasCone ? casts.find(({ kind }) => kind === LINK_CAST) : undefined;
  return link ? [[view[0] + (link.left + link.right) / 2, view[1] + link.bottom, LINK_LAMP]] : [];
};

export { linkLamp };
