/* @layer renderer-hud @kind logic */
import type { WorldControls } from '@app/compounds/HudWorldMap';
import { mapFrame } from './map-frame';
import type { MapHandsInput } from './map-hands.type';

const mapControls = (input: MapHandsInput, press: () => void): WorldControls => {
  const frame = mapFrame(input);
  const moves = input.page?.moves;
  return {
    moveBy: (across, down) => { if (frame) moves?.moveBy(across * frame.step, down * frame.step); },
    zoomBy: (factor, across, down) => {
      if (!frame) return;
      const { w, h, step, camera } = frame;
      moves?.zoomBy(factor, { x: camera.x + (across - w / 2) * step, y: camera.y + (down - h / 2) * step });
    },
    press,
  };
};

export { mapControls };
