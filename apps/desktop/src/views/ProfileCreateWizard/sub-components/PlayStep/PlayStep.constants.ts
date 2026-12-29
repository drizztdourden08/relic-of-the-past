/* @layer renderer-components @kind constants */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { SegmentOption } from '@drizztdourden08/tessera/primitives';
import type { PlayItems, PlayKind } from './PlayStep.type';

const playOptions = (t: I18n['t'], withArchipelago: boolean): SegmentOption<PlayKind>[] => [
  { value: 'normal', label: t('race:play.normal') },
  ...(withArchipelago ? [{ value: 'online' as const, label: 'Archipelago' }] : []),
  { value: 'archipelia', label: 'Archipelia' },
  { value: 'race', label: t('race:play.race') },
];

const itemOptions = (t: I18n['t'], withOthers: boolean): SegmentOption<PlayItems>[] => [
  { value: 'randomizer', label: t('race:items.randomizer') },
  { value: 'original', label: t('race:items.original') },
  ...(withOthers ? [
    { value: 'own-copy' as const, label: t('race-lobby:items.ap-same'), disabled: t('race-lobby:later') },
    { value: 'shared' as const, label: t('race-lobby:items.ap-shared'), disabled: t('race-lobby:later') },
  ] : []),
];

const LOBBY_CODE_LENGTH = 9;

export { itemOptions, LOBBY_CODE_LENGTH, playOptions };
