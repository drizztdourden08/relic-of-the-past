/* @layer renderer-components @kind constants */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { experimentalFeaturesEnabled } from '@rotp/features';
import type { RaceRoomForm } from '@rotp/randomizer';
import type { SegmentOption } from '@drizztdourden08/tessera/primitives';
import type { RaceVia } from '@app/race-online';
import type { AppSettings } from '@app/settings.type';
import type { PlayItems, PlayKind } from './PlayStep.type';

const playOptions = (t: I18n['t'], withArchipelago: boolean): SegmentOption<PlayKind>[] => [
  { value: 'normal', label: t('race:play.normal') },
  ...(withArchipelago ? [{ value: 'online' as const, label: 'Archipelago' }] : []),
  { value: 'archipelia', label: 'Archipelia' },
  { value: 'race', label: t('race:play.race') },
];

const formOptions = (t: I18n['t']): SegmentOption<RaceRoomForm>[] => [
  { value: 'shared', label: t('race-lobby:items.ap-shared') },
  { value: 'own-copy', label: t('race-lobby:items.ap-same') },
];

const itemOptions = (t: I18n['t'], withRooms: boolean): SegmentOption<PlayItems>[] => [
  { value: 'randomizer', label: t('race:items.randomizer') },
  { value: 'original', label: t('race:items.original') },
  ...(withRooms ? formOptions(t) : []),
];

const raceWays = (settings: AppSettings): SegmentOption<RaceVia>[] => [
  { value: 'archipelia', label: 'Archipelia' },
  ...(experimentalFeaturesEnabled(settings) ? [{ value: 'archipelago' as const, label: 'Archipelago' }] : []),
];

const LOBBY_CODE_LENGTH = 9;

const PLAYER_NAME_LENGTH = 32;

const SLOT_NAME_LENGTH = 16;

export { formOptions, itemOptions, LOBBY_CODE_LENGTH, PLAYER_NAME_LENGTH, playOptions, raceWays, SLOT_NAME_LENGTH };
