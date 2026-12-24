/* @layer renderer-app @kind logic */
import { devGates, readGameState } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { screenIdForGameId } from '@rotp/game-data';
import { readHandArea } from '@rotp/navigation';
import { LARGE_AREA_PX, NO_FLOOD, NO_NAVIGATION_DATA } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import { openReport } from './open-report';
import { outdoorView } from './outdoor-view';
import { screenKey } from './screen-key';
import { standProbe } from './stand-probe';

const readLiveScreen = (core: DevCore): LiveScreen => {
  const report = openReport(core);
  if (!devGates.navigationData(core)) throw new Error(NO_NAVIGATION_DATA);
  const probe = standProbe(core, report.areaOrigin);
  const area = readHandArea({
    indoors: report.indoors,
    index: report.index,
    world: report.world,
    isLarge: report.areaSize.width >= LARGE_AREA_PX,
    standTests: [probe.firm, probe.soft],
    outdoorsOf: (screenIndex) => outdoorView(core, report, screenIndex),
  });
  const [screen] = area?.screens ?? [];
  if (!area || !screen) throw new Error(NO_FLOOD);
  const { start, ground, screens } = area;
  const { screenId } = readGameState(core);
  const quarters = screens.map((quarter) => ({
    screenId: quarter === screen ? screenId : screenIdForGameId({ kind: 'overworld', screen: quarter.screenIndex }),
    screen: quarter,
  }));
  return { report, key: screenKey(report), start, screen, quarters, ground, probe };
};

export { readLiveScreen };
