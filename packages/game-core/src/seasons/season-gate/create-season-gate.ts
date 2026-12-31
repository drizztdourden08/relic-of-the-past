/* @layer bridge-wasm @kind logic */
import { DRY_STAGE } from '../../shadow-casting/live-scene/live-scene.constants';
import type { SeasonSetting } from '../season-calendar';
import { OPENING_SEASON, OTHER_MOMENT_HOURS } from './season-gate.constants';
import type { GateScene, SeasonGate } from './season-gate.type';

const createSeasonGate = (): SeasonGate => {
  const now = { isOpen: false, isInOpening: false, area: 0, hours: 0 };

  const look = ({ stage, area, room }: GateScene, hours: number): void => {
    const isElsewhere = room !== null || area !== now.area || Math.abs(hours - now.hours) > OTHER_MOMENT_HOURS;
    if (stage < DRY_STAGE) Object.assign(now, { isOpen: false, isInOpening: true });
    else if (!now.isInOpening || isElsewhere) Object.assign(now, { isOpen: true, isInOpening: false });
    now.area = area;
    now.hours = hours;
  };

  const shown = (setting: SeasonSetting): SeasonSetting => (now.isOpen || setting === 'off' ? setting : OPENING_SEASON);

  return {
    shown,
    pass: (setting, scene, hours) => {
      look(scene, hours);
      return shown(setting);
    },
  };
};

export { createSeasonGate };
