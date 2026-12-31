/* @layer bridge-wasm @kind logic */
import type { SceneWindow } from '../../height-scene';

const movedWindow = (window: SceneWindow, [across, down]: readonly [number, number], daylight: number): SceneWindow => {
  const { x, y, faces, foot, share } = window;
  return { ...window, x: x + across, y: y + down, foot: foot + (faces[0] === 0 ? faces[1] * down : faces[0] * across), share: share * daylight };
};

export { movedWindow };
