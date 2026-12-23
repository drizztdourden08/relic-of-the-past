/* @layer shared-hud @kind logic */
import { placeRoot } from '../layout';
import { quickMoment } from './quick-moment';
import type { LayoutQuick } from '../menu-engine.type';

const layoutQuick: LayoutQuick = (quick, state, input) => {
  const { data, words } = input;
  return placeRoot(quick.root, quickMoment(state, { quick, data, words }).moment, input);
};

export { layoutQuick };
