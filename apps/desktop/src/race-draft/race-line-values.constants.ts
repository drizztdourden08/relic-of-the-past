/* @layer renderer-lib @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { RaceGroup } from '@rotp/run-record';
import { layoutById } from '@rotp/hud';
import { layoutLabel } from '@app/hud-layout-editing/layout-label';
import { playedLanguage } from '@app/profiles/played-language';
import { languageLabel } from '@app/views/DataManager/sub-components/language-label';
import { changedInGroup } from './changed-in-group';
import type { RaceLineValue } from './race-line.type';

const originalOr = (t: I18n['t'], changed: number, base = t('race:line.original')): string =>
  (changed === 0 ? base : t('race:line.changed', { base, count: changed }));

const pictureValue: RaceLineValue = ({ rules }, t) => {
  const { extendedRendering, aspectRatio } = rules.settings;
  const isWide = extendedRendering === true && typeof aspectRatio === 'string' && aspectRatio !== 'original';
  if (!isWide) return originalOr(t, changedInGroup(rules.settings, 'picture'), t('race:line.original-picture'));
  return /^\d/.test(aspectRatio) ? aspectRatio : t('race:line.wide');
};

const hudValue: RaceLineValue = ({ rules }, t) => {
  const { hudStyle, hudMode } = rules.settings;
  if (hudStyle === 'modern') {
    const layout = layoutById(rules.hudLayout ?? '');
    return layout === undefined ? t('race:line.own-layout') : layoutLabel(layout, t);
  }
  return hudMode === 'enhanced' ? t('race:line.enhanced') : originalOr(t, changedInGroup(rules.settings, 'hud'));
};

const spriteValue: RaceLineValue = ({ rules }, t) => {
  const { linkSprite } = rules.settings;
  if (typeof linkSprite === 'string') return linkSprite;
  return rules.spritePacks.length > 0 ? t('race:line.packs', { count: rules.spritePacks.length }) : t('race:line.original');
};

const gameplayValue: RaceLineValue = ({ rules, play }, t) => {
  const options = originalOr(t, changedInGroup(rules.settings, 'gameplay'));
  return play.palace ? `${options}, ${t('wizards:profile.palace.label')}` : options;
};

const LINE_VALUES: Readonly<Record<RaceGroup, RaceLineValue>> = {
  gameplay: gameplayValue,
  language: ({ play }, t) => languageLabel(playedLanguage(play.language), t),
  picture: pictureValue,
  hud: hudValue,
  sprite: spriteValue,
  names: ({ rules }, t) => (rules.namePacks.length > 0 ? t('race:line.packs', { count: rules.namePacks.length }) : t('race:line.games-own')),
  music: ({ play }, t) => play.msuPack || t('race:line.games-own'),
};

export { LINE_VALUES };
