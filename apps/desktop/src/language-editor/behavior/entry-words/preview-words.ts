/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { PreviewWords } from '@rotp/design/packs';

const previewWords = (t: I18n['t']): PreviewWords => {
  const box = (at: number, total: number): string => t('language-editor:preview.box', { at, total });
  const choose = t('language-editor:preview.choose');
  const restart = t('language-editor:preview.restart');
  const next = t('language-editor:preview.next');

  return {
    box,
    closes: t('language-editor:preview.closes'),
    choose,
    restart,
    next,
    stage: ({ position, total, atEnd, hasChoice }) => (
      [box(position, total), atEnd ? restart : next, ...(hasChoice ? [choose] : [])].join(', ')
    ),
    samples: t('language-editor:preview.samples'),
    playerName: (max) => t('language-editor:preview.player-name', { max }),
    digit: t('language-editor:preview.digit'),
    cannotDraw: t('language-editor:preview.cannot-draw'),
    loading: t('language-editor:preview.loading'),
  };
};

export { previewWords };
