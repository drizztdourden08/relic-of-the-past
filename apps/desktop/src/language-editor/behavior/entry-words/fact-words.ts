/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { EntryWords } from '@rotp/design/packs';

const factWords = (t: I18n['t']): EntryWords['facts'] => ({
  labels: {
    who: t('language-editor:facts.who'),
    where: t('language-editor:facts.where'),
    also: t('language-editor:facts.also'),
    trigger: t('language-editor:facts.trigger'),
    source: t('language-editor:facts.source'),
    blocks: t('language-editor:facts.blocks'),
    lines: t('language-editor:facts.lines'),
    variables: t('language-editor:facts.names'),
    contains: t('language-editor:facts.contains'),
  },
  none: t('language-editor:facts.none'),
  noSource: t('language-editor:facts.no-source'),
  noRecord: t('language-editor:facts.no-record'),
  blockEnds: {
    wait: t('language-editor:facts.ends.wait'),
    'message-end': t('language-editor:facts.ends.message'),
  },
  speakers: {
    follower: t('language-editor:speaker.follower'),
    place: t('language-editor:speaker.place'),
    room: t('language-editor:speaker.room'),
    'cursor-frame': t('language-editor:speaker.cursor'),
    engine: t('language-editor:speaker.game'),
  },
  native: ({ kind, code }) => ({
    type: t('language-editor:native.type', { code }),
    pickup: t('language-editor:native.pickup', { code }),
    companion: t('language-editor:native.companion', { code }),
    area: t('language-editor:native.area', { code }),
    room: t('language-editor:native.room', { code }),
    code: t('language-editor:native.code', { code }),
  })[kind],
  playerName: t('language-editor:contains.player-name'),
  digits: (count) => t('language-editor:contains.digits', { count }),
  names: (names) => t('language-editor:contains.names', { count: names.length, names: names.join(', ') }),
  waits: (count) => t('language-editor:contains.waits', { count }),
  pauses: (count) => t('language-editor:contains.pauses', { count }),
});

export { factWords };
