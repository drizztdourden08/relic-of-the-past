/* @layer renderer-components @kind logic */
import { all } from '@rotp/game-data';
import { placeName } from '@app/game/record-text';
import { inGameLanguage } from '@app/shell/game-locale';
import { KNOWN_MUSIC } from '../HideRoundLayer.constants';
import type { RoundLinesRequest } from '../HideRoundLayer.type';

const regionName = (region: string | undefined): string[] =>
  inGameLanguage(() => all('location').filter(({ id }) => id === region).map(placeName));

const clueTexts = ({ store: { clues }, t }: RoundLinesRequest): string[] => {
  const { world, region, indoors, music } = clues;
  const song = KNOWN_MUSIC.find((id) => id === music);
  return [
    ...(world === undefined ? [] : [t(`hide-and-seek:clue.world.${world}`)]),
    ...regionName(region),
    ...(indoors === undefined ? [] : [t(`hide-and-seek:clue.indoors.${indoors ? 'yes' : 'no'}`)]),
    ...(song === undefined ? [] : [t('hide-and-seek:clue.music.plays', { song: t(`hide-and-seek:song.${song}`) })]),
  ];
};

export { clueTexts };
