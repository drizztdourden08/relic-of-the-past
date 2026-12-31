/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { FindingTexts } from './finding-texts.type';

const FINDING_TEXTS: FindingTexts = {
  'json-syntax': ({ reason }) => msg(`mods-pack:json.${reason}`),
  'missing-field': ({ field }) => msg('mods-pack:finding.missing-field', { field }),
  'unknown-field': ({ field }) => msg('mods-pack:finding.unknown-field', { field }),
  'bad-value': ({ field, detail }) => msg('mods-pack:finding.bad-value', { field, detail }),
  'bad-picture': ({ detail }) => msg('mods-pack:finding.bad-picture', { detail }),
  'unknown-page': ({ detail }) => msg('mods-pack:finding.unknown-page', { detail }),
  'unknown-target': ({ detail }) => msg('mods-pack:finding.unknown-target', { detail }),
  'unknown-key': ({ what, detail }) => msg(`mods-pack:key.${what}`, { detail }),
  'music-fault': ({ what, detail }) => msg(`mods-pack:music.${what}`, { detail }),
  'palette-fault': ({ target, detail }) => msg('mods-pack:finding.palette-fault', { target, detail }),
  'spawn-refused': ({ detail }) => msg('mods-pack:finding.spawn-refused', { detail }),
  'rules-no-sprites': () => msg('mods-pack:finding.rules-no-sprites'),
  'unknown-call': ({ detail }) => msg('mods-pack:finding.unknown-call', { detail }),
  'web-closed': ({ detail }) => msg('mods-pack:finding.web-closed', { detail }),
  'script-syntax': ({ detail }) => msg('mods-pack:finding.script-syntax', { detail }),
  'script-import': ({ detail }) => msg('mods-pack:finding.script-import', { detail }),
  'script-export': ({ detail }) => msg('mods-pack:finding.script-export', { detail }),
  'app-uses-page': ({ detail }) => msg('mods-pack:finding.app-uses-page', { detail }),
  'net-not-asked': ({ detail }) => msg('mods-pack:finding.net-not-asked', { detail }),
  'action-not-heard': ({ detail }) => msg('mods-pack:finding.action-not-heard', { detail }),
  'rules-load': ({ detail }) => msg('mods-pack:finding.rules-load', { detail }),
  'rules-unknown': ({ detail }) => msg('mods-pack:finding.rules-unknown', { detail }),
  'rules-not-asked': ({ detail }) => msg('mods-pack:finding.rules-not-asked', { detail }),
  'rules-not-there': ({ detail }) => msg('mods-pack:finding.rules-not-there', { detail }),
  'page-uses-app': () => msg('mods-pack:finding.page-uses-app'),
  'rules-stop': ({ hook, detail }) => msg('mods-pack:finding.rules-stop', { hook, detail }),
  'rules-heavy': ({ steps, most }) => msg('mods-pack:finding.rules-heavy', { steps, most }),
  'text-missing': ({ language, detail }) => msg('mods-pack:finding.text-missing', { language, detail }),
  'text-unknown': ({ detail }) => msg('mods-pack:finding.text-unknown', { detail }),
  'text-not-string': ({ detail }) => (detail === '' ? msg('mods-pack:finding.text-file') : msg('mods-pack:finding.text-not-string', { detail })),
  'text-language': ({ detail }) => msg('mods-pack:finding.text-language', { detail }),
  'text-not-listed': ({ detail }) => msg('mods-pack:finding.text-not-listed', { detail }),
  'off-floor': ({ detail }) => msg('mods-pack:finding.off-floor', { detail }),
  'line-unused': ({ detail }) => msg('mods-pack:finding.line-unused', { detail }),
};

export { FINDING_TEXTS };
