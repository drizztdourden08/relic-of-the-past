/* @layer renderer-app @kind logic */
import { devGates } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { readHandScreen } from '@rotp/navigation';
import { NO_FLOOD, NO_NAVIGATION_DATA } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import { openReport } from './open-report';
import { outdoorView } from './outdoor-view';
import { screenKey } from './screen-key';
import { standProbe } from './stand-probe';

const readLiveScreen = (core: DevCore): LiveScreen => {
  const report = openReport(core);
  if (!devGates.navigationData(core)) throw new Error(NO_NAVIGATION_DATA);
  const probe = standProbe(core, report.areaOrigin);
  const screen = readHandScreen({
    indoors: report.indoors,
    index: report.index,
    world: report.world,
    standTests: [probe.firm, probe.soft],
    outdoors: outdoorView(core, report),
  });
  if (!screen) throw new Error(NO_FLOOD);
  return { report, key: screenKey(report), screen, probe };
};

export { readLiveScreen };
