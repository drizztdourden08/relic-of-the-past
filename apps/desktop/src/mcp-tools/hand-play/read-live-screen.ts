/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { readHandScreen } from '@rotp/navigation';
import { NO_FLOOD } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import { openReport } from './open-report';
import { screenKey } from './screen-key';
import { standProbe } from './stand-probe';

const readLiveScreen = (core: DevCore): LiveScreen => {
  const report = openReport(core);
  const probe = standProbe(core, report.areaOrigin);
  const screen = readHandScreen({
    indoors: report.indoors, index: report.index, world: report.world, standTests: [probe.firm, probe.soft],
  });
  if (!screen) throw new Error(NO_FLOOD);
  return { report, key: screenKey(report), screen, probe };
};

export { readLiveScreen };
