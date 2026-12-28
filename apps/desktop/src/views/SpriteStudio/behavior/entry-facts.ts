/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { StudioEntry, StudioReplacement } from '../SpriteStudio.type';

const entryFacts = (t: I18n['t'], { target }: StudioEntry, replacement: StudioReplacement | undefined) => {
  if (!target) return [[{ label: t('views-sprite-studio:detail.kind'), value: t('views-sprite-studio:detail.doorwayChoice') }]];
  const poses = target.poses.length;
  const changed = Object.keys(replacement?.cells ?? {}).length;
  const palettes = Object.keys(replacement?.palettes ?? {}).length;

  return [[
    { label: t('views-sprite-studio:detail.pictures'), value: t('views-sprite-studio:detail.picturesOf', { changed, total: target.cells.length }) },
    ...(poses > 0 ? [{ label: t('views-sprite-studio:detail.poses'), value: String(poses) }] : []),
    { label: t('views-sprite-studio:detail.colors'), value: t('views-sprite-studio:detail.palettes', { count: palettes }) },
    { label: t('views-sprite-studio:detail.size'), value: t('views-sprite-studio:detail.sameSize') },
  ]];
};

export { entryFacts };
