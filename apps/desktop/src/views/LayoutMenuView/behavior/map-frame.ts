/* @layer renderer-hud @kind logic */
import { FLOOR_MARGIN } from '@app/compounds/HudMap';
import type { MapFrame, MapHandsInput } from './map-hands.type';
import { showsMap } from './shows-map';

const mapFrame = ({ page, placed, scale, containerRef }: MapHandsInput): MapFrame | null => {
  const { box, camera } = page?.view ?? {};
  const rect = placed.find((one) => showsMap(one, 'floor'))?.rect;
  const host = containerRef.current?.getBoundingClientRect();
  if (!box || !camera || !rect || !host) return null;
  const [w, h] = [rect.w * scale, rect.h * scale];
  return {
    left: host.left + rect.x * scale, top: host.top + rect.y * scale, w, h, camera,
    step: 1 / (Math.min(w / box.w, h / box.h) * FLOOR_MARGIN * camera.zoom),
  };
};

export { mapFrame };
