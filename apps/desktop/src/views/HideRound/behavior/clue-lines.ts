/* @layer renderer-components @kind logic */
import { getLocation } from '@rotp/game-data';
import type { LocationId } from '@rotp/game-data';
import { placeName } from '@app/game/record-text';
import { KNOWN_MUSIC } from '../HideRound.constants';
import type { RoundLine, RoundLinesRequest } from '../HideRound.type';

const regionName = (region: string): string => {
  const location = getLocation(region as LocationId);
  return location === undefined ? '' : placeName(location);
};

const clueLines = ({ store: { clues, warmth }, t }: RoundLinesRequest): RoundLine[] => {
  const { world, region, indoors, music } = clues;
  const texts = [
    region === undefined ? '' : regionName(region),
    indoors === undefined ? '' : t(`hide-and-seek:clue.indoors.${indoors ? 'yes' : 'no'}`),
    music === undefined || !KNOWN_MUSIC.has(music) ? '' : t('hide-and-seek:clue.music.plays', { song: t(`hide-and-seek:song.${music}`) }),
  ].filter((text) => text !== '');
  const [first, ...rest] = world === undefined ? texts : [t(`hide-and-seek:clue.world.${world}`), ...texts];
  return [
    ...(first === undefined ? [] : [{ id: 'clues', values: { kind: 'place' as const, tone: 'plain' as const, title: first, ...(rest.length > 0 ? { detail: rest.join(', ') } : {}) } }]),
    ...(warmth === 'same' ? [] : [{ id: 'warmth', values: { kind: 'place' as const, tone: warmth === 'warmer' ? 'good' as const : 'warning' as const, title: t(`hide-and-seek:clue.${warmth}`) } }]),
  ];
};

export { clueLines };
