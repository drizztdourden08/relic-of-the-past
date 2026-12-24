/* @layer shared-hud @kind logic */
import { quickMoment } from './quick-moment';
import { quickStateAt } from './quick-state-at';
import type { OpenQuick } from '../menu-engine.type';

const openQuick: OpenQuick = (source, last) => quickStateAt(quickMoment(last ?? null, source).held, true);

export { openQuick };
