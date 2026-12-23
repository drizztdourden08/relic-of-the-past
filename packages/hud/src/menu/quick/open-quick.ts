/* @layer shared-hud @kind logic */
import { quickMoment } from './quick-moment';
import type { OpenQuick } from '../menu-engine.type';

const openQuick: OpenQuick = (source, last) => ({ open: true, entry: quickMoment(last ?? null, source).held?.id ?? null });

export { openQuick };
