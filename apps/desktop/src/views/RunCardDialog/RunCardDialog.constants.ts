/* @layer renderer-components @kind constants */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { RunCardWords } from './RunCardDialog.type';

const SEED_OPTION_KEYS: readonly string[] = ['goal', 'mode', 'small_key_shuffle', 'shop_shuffle_mode'];

const ROM_HASH_SHOWN = 8;

const SEED_MASK = '******';

const runCardWords = (t: I18n['t']): RunCardWords => ({
  badge: t('widgets:timer.card.badge'),
  headings: {
    running: t('widgets:timer.card.heading.running'),
    break: t('widgets:timer.card.heading.break'),
    finished: t('widgets:timer.card.heading.finished'),
    'given-up': t('widgets:timer.card.heading.given-up'),
  },
  seedHeading: t('widgets:timer.card.heading.seed'),
  gameTime: (time) => t('widgets:timer.gameTime', { time }),
  seed: t('widgets:timer.card.seed'),
  sittings: t('widgets:timer.card.sittings'),
  counts: t('widgets:timer.card.counts'),
  countsLine: ({ deaths, saveQuits, resets }) => t('widgets:timer.card.countsLine', { deaths, saveQuits, resets }),
  states: t('widgets:timer.card.states'),
  statesLine: ({ stateSaves, stateLoads }) => t('widgets:timer.card.statesLine', { saves: stateSaves, loads: stateLoads }),
  penalty: t('widgets:timer.card.penalty'),
  vanillaSafe: t('widgets:timer.card.vanillaSafe'),
  on: t('widgets:timer.card.on'),
  off: t('widgets:timer.card.off'),
  appRom: t('widgets:timer.card.appRom'),
  app: t('widgets:timer.card.app'),
  rom: t('widgets:timer.card.rom'),
  build: t('build-code:build'),
  runCode: t('widgets:timer.card.runCode'),
  raceHeadings: { finished: t('race:end.finished'), 'given-up': t('race:end.forfeited') },
  raceEnded: t('race-lobby:end.ended'),
  raceCode: t('race:code.short'),
  raceRules: t('race:rules-kept.label'),
  rulesKept: t('race:rules-kept.yes'),
  rulesBroken: t('race:rules-kept.no'),
  seedCode: t('widgets:timer.card.seedCode'),
  changedOptions: t('widgets:timer.card.changedOptions'),
  more: (count) => t('widgets:timer.card.more', { count }),
  sittingsChip: (count) => t('widgets:timer.card.sittingsChip', { count }),
  chips: {
    'no-states': t('widgets:timer.chip.no-states'),
    states: t('widgets:timer.chip.states'),
    'no-turbo': t('widgets:timer.chip.no-turbo'),
    turbo: t('widgets:timer.chip.turbo'),
    'no-cheats': t('widgets:timer.chip.no-cheats'),
    cheats: t('widgets:timer.chip.cheats'),
    mods: t('widgets:timer.chip.mods'),
    'started-late': t('widgets:timer.chip.started-late'),
    'save-edited': t('widgets:timer.chip.save-edited'),
    crash: t('widgets:timer.chip.crash'),
    copied: t('widgets:timer.chip.copied'),
    'dev-tools': t('widgets:timer.chip.dev-tools'),
    'rules-changed': t('race:chip.rules-changed'),
    'race-ended': t('race-lobby:chip.race-ended'),
  },
});

export { ROM_HASH_SHOWN, SEED_MASK, SEED_OPTION_KEYS, runCardWords };
