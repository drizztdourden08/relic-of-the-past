/* @layer bridge-wasm @kind logic */
import { isShownAt } from './is-shown-at';
import { SHARES, TONES } from './snow-fall.constants';
import type { FallFrame } from './snow-fall.type';

const drawPowder = (frame: FallFrame): void => {
  const { pen, zoom, scene: { powder }, left, top, night } = frame, color = TONES.snow.map((value, at) => Math.round(value - night * (TONES.snowNight[at] ?? 0)));
  pen.fillStyle = `rgba(${color.join(',')},${SHARES.powder})`;
  for (const speck of powder) {
    const x = Math.round(speck.x - left), y = Math.round(speck.y - speck.z - top);
    if (isShownAt(frame, x, y)) pen.fillRect(x * zoom, y * zoom, speck.size * zoom, speck.size * zoom);
  }
};

export { drawPowder };
