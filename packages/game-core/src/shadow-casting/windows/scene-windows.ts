/* @layer bridge-wasm @kind logic */
import type { SceneLamp } from '../height-scene';
import { litPixels } from './lit-pixels';
import { openBook } from './open-book';
import { paneOf } from './pane-of';
import { placedWindows } from './placed-windows';
import { GLOW_STEP, WARM, WHOLE_STRENGTH } from './windows.constants';
import type { SceneWindows, WindowInputs, WindowPane } from './windows.type';

const sceneWindows = (inputs: WindowInputs, lamps: readonly SceneLamp[]): { windows: SceneWindows; lamps: SceneLamp[] } => {
  const { screenId, objects, glow, area } = inputs;
  const book = openBook(), panes: WindowPane[] = [], placed = placedWindows(screenId, objects);
  for (const window of placed) {
    for (const lit of litPixels(window.window, area)) {
      const { color, strength } = lit.glow;
      const light = book.numberOf(window.key, { habit: window.habit, color: color === 'drawing' ? null : color === 'warm' ? WARM : color, strength });
      for (const cell of lit.cells) glow[cell] = light * GLOW_STEP;
      const pane = paneOf(window, lit, light, inputs);
      if (pane) panes.push(pane);
    }
  }
  const habits = new Map(placed.map(({ key, habit }) => [key, habit]));
  return {
    windows: { lights: book.lights, panes },
    lamps: lamps.map((lamp) => (lamp.owner === undefined ? lamp : {
      ...lamp, light: book.numberOf(lamp.owner, { habit: habits.get(lamp.owner) ?? 'house', color: WARM, strength: WHOLE_STRENGTH }),
    })),
  };
};

export { sceneWindows };
