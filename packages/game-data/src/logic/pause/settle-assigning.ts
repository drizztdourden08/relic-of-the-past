/* @layer shared-game @kind logic */
import type { AssigningState, BrowsingState } from './pause.type';

const settleAssigning = ({ screen, section, cursor }: AssigningState): BrowsingState =>
  ({ phase: 'browsing', screen, section, cursor });

export { settleAssigning };
