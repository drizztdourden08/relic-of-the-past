/* @layer renderer-app @kind logic */
import { overworldScreenOf } from '@rotp/game-core';
import type { TeleportReport } from '@rotp/game-core';
import { screenKey } from './screen-key';

const quarterKey = (report: TeleportReport): string =>
  (report.indoors ? screenKey(report) : `${screenKey(report)}:${overworldScreenOf(report.world, report.index)}`);

export { quarterKey };
