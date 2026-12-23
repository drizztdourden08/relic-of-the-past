/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { readHandScreen } from '@rotp/navigation';
import { NO_FLOOD } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import { openReport } from './open-report';
import { screenKey } from './screen-key';

const readLiveScreen = (core: DevCore): LiveScreen => {
  const report = openReport(core);
  const screen = readHandScreen({ indoors: report.indoors, index: report.index, world: report.world });
  if (!screen) throw new Error(NO_FLOOD);
  return { report, key: screenKey(report), screen };
};

export { readLiveScreen };
