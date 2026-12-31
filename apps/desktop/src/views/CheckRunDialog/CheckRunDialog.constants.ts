/* @layer renderer-components @kind constants */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { CheckRunWords } from '@rotp/design';

const checkRunWords = (t: I18n['t']): CheckRunWords => ({
  intro: t('widgets:timer.check.intro'),
  open: t('widgets:timer.check.pick'),
  file: (name) => t('widgets:timer.check.file', { name }),
  whole: t('widgets:timer.check.whole'),
  changed: t('widgets:timer.check.changed'),
  notRun: t('widgets:timer.check.notRun'),
  code: t('widgets:timer.card.runCode'),
  real: t('widgets:timer.real'),
  game: t('widgets:timer.game'),
  marks: t('widgets:timer.check.marks'),
  noMarks: t('widgets:timer.check.noMarks'),
  build: t('build-code:build'),
  markNames: {
    states: t('widgets:timer.chip.states'),
    turbo: t('widgets:timer.chip.turbo'),
    cheats: t('widgets:timer.chip.cheats'),
    mods: t('widgets:timer.chip.mods'),
    'dev-tools': t('widgets:timer.chip.dev-tools'),
    'save-edited': t('widgets:timer.chip.save-edited'),
    'started-late': t('widgets:timer.chip.started-late'),
    copied: t('widgets:timer.chip.copied'),
    crash: t('widgets:timer.chip.crash'),
    'rules-changed': t('race:chip.rules-changed'),
    'race-ended': t('race-lobby:chip.race-ended'),
  },
  problems: {
    'not-a-run': t('widgets:timer.check.notRun'),
    'chain-broken': t('widgets:timer.check.problem.chain-broken'),
    'code-mismatch': t('widgets:timer.check.problem.code-mismatch'),
    'finish-mismatch': t('widgets:timer.check.problem.finish-mismatch'),
    'split-not-logged': t('widgets:timer.check.problem.split-not-logged'),
    'mark-not-logged': t('widgets:timer.check.problem.mark-not-logged'),
    'not-finished': t('widgets:timer.check.problem.not-finished'),
    'clock-behind': t('race:check.clock-behind'),
  },
  brokenAt: (entry) => t('widgets:timer.check.brokenAt', { entry }),
  race: t('race:title'),
  raceCode: t('race:code.short'),
  raceRules: t('race:rules-kept.label'),
  rulesKept: t('race:rules-kept.yes'),
  rulesBroken: t('race:rules-kept.no'),
  forfeited: t('race:end.forfeited'),
  compare: t('widgets:timer.check.compare'),
  same: t('widgets:timer.check.same'),
  different: t('widgets:timer.check.different'),
  note: t('widgets:timer.check.note'),
});

export { checkRunWords };
