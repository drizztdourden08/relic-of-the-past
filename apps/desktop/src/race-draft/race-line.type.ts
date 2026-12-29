/* @layer renderer-lib @kind types */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { RaceGroup } from '@rotp/run-record';
import type { RaceStartValue } from './race-draft.type';

type RaceLineId = 'rules' | RaceGroup;

interface RaceLine {
  id: RaceLineId;
  label: string;
  value: string;
}

type RaceLineValue = (value: RaceStartValue, t: I18n['t']) => string;

export type { RaceLine, RaceLineId, RaceLineValue };
