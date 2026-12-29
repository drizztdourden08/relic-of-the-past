/* @layer renderer-hud @kind logic */
import { LABEL_LINES, LABEL_ROOM, SIGN_ROOM } from '../HudWorldMap.constants';
import type { PlacedLabel, WorldPlace } from '../HudWorldMap.type';
import { boxesMeet } from './boxes-meet';
import type { LabelBoard, ScreenBox } from './world-painter.type';

const signBoxes = ({ placed, pins, size, pin, scale, sight }: LabelBoard): ScreenBox[] => {
  const signs = placed.map(({ left, top }) => {
    const reach = size * SIGN_ROOM;
    return { left: left - reach, top: top - reach, right: left + reach, bottom: top + reach };
  });
  const flags = pins.map(({ x, y }) => {
    const [left, top] = [(x - sight.x) * scale, (y - sight.y) * scale];
    return { left: left - pin, top: top - pin * 2, right: left + pin, bottom: top + pin * 0.3 };
  });
  return [...signs, ...flags];
};

const placeLabels = (places: readonly WorldPlace[], board: LabelBoard): PlacedLabel[] => {
  const { scale, sight, tall, most, widthOf } = board;
  const taken = signBoxes(board);
  const labels: PlacedLabel[] = [];
  for (const { name, x, y } of places) {
    if (labels.length >= most) break;
    const half = widthOf(name) / 2 + tall * LABEL_ROOM;
    const boxAt = (line: number): ScreenBox => {
      const [left, top] = [(x - sight.x) * scale, (y - sight.y) * scale + line * tall];
      return { left: left - half, top: top - tall * LABEL_ROOM, right: left + half, bottom: top + tall * LABEL_ROOM };
    };
    const line = LABEL_LINES.find((shift) => !taken.some((box) => boxesMeet(box, boxAt(shift))));
    if (line === undefined) continue;
    taken.push(boxAt(line));
    labels.push({ name, x, y: y + (line * tall) / scale, half });
  }
  return labels;
};

export { placeLabels };
