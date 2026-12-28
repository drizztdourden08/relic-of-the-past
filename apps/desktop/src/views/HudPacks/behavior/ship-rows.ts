/* @layer renderer-components @kind logic */
import type { HudShipProblem } from '@rotp/hud';
import { problemFix } from './problem-fix';
import { problemText } from './problem-text';
import { SHIP_POINTS, SOUND_POINT } from './ship-list.constants';
import type { ShipPoint, ShipRow, ShipTools } from './ship-list.type';

const waitingText = ({ inMenu }: ShipPoint, problems: readonly HudShipProblem[], { t }: ShipTools): string | undefined => {
  if (problems.some(({ code }) => code === 'broken')) return t('hud-editor:ship.waits-sound');
  if (inMenu && problems.some(({ code }) => code === 'menu-missing')) return t('hud-editor:ship.waits-menu');
  return undefined;
};

const pointRows = (point: ShipPoint, problems: readonly HudShipProblem[], tools: ShipTools): ShipRow[] => {
  const { id } = point;
  const label = tools.text(point.label);
  const own = problems.filter(point.covers);
  if (own.length === 0) {
    const waits = waitingText(point, problems, tools);
    return [{ id, label, state: waits === undefined ? 'pass' : 'skip', detail: waits }];
  }
  const groups = id === SOUND_POINT ? own.map((problem) => [problem]) : [own];
  return groups.map((group, at) => ({
    id: `${id}-${at}`,
    label,
    state: 'fail',
    detail: problemText(group, tools),
    ...group.slice(0, 1).map((problem) => problemFix(problem, tools.layout))[0],
  }));
};

const shipRows = (problems: readonly HudShipProblem[], tools: ShipTools): readonly ShipRow[] =>
  SHIP_POINTS.flatMap((point) => pointRows(point, problems, tools));

export { shipRows };
