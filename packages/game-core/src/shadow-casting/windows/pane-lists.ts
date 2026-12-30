/* @layer bridge-wasm @kind logic */
import { hexColor } from './hex-color';
import { PANE_LIMIT } from './windows.constants';
import type { SceneWindows } from './windows.type';

const paneLists = ({ panes }: SceneWindows, levels: readonly number[]): { count: number; lists: Record<string, Float32Array> } => {
  const shown = panes.filter(({ light }) => (levels[light] ?? 0) > 0).slice(0, PANE_LIMIT);
  const places = new Float32Array(PANE_LIMIT * 4), sizes = new Float32Array(PANE_LIMIT * 4), colors = new Float32Array(PANE_LIMIT * 4);
  for (const [at, pane] of shown.entries()) {
    places.set([pane.x, pane.foot, pane.ground, pane.isRound ? 1 : 0], at * 4);
    sizes.set([pane.half, pane.low, pane.high, 0], at * 4);
    colors.set([...hexColor(pane.color), pane.strength * (levels[pane.light] ?? 0)], at * 4);
  }
  return { count: shown.length, lists: { u_paneAt: places, u_paneSize: sizes, u_paneColor: colors } };
};

export { paneLists };
