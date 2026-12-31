/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ProblemTexts } from './problem-texts.type';

const PROBLEM_TEXTS: ProblemTexts = {
  'no-manifest': () => msg('mods:problem.no-manifest'),
  'not-json': ({ detail }) => msg('mods:problem.not-json', { detail }),
  newer: ({ detail }) => msg('mods:problem.newer', { detail }),
  'full-access': () => msg('mods:problem.full-access'),
  'bad-field': ({ field, detail }) => msg('mods:problem.bad-field', { field, detail }),
  'wrong-folder': ({ detail }) => msg('mods:problem.wrong-folder', { detail }),
  'missing-file': ({ detail }) => msg('mods:problem.missing-file', { detail }),
  'too-large': ({ detail }) => msg('mods:problem.too-large', { detail }),
  'too-dark': ({ detail }) => msg('mods:problem.too-dark', { detail }),
  'not-a-mod': () => msg('mods:problem.not-a-mod'),
  damaged: ({ detail }) => msg('mods:problem.damaged', { detail }),
  'bad-file': ({ detail }) => msg('mods:problem.bad-file', { detail }),
  'bad-content': ({ detail }) => msg('mods:problem.bad-content', { detail }),
  'bad-lines': ({ file, detail }) => msg('mods:problem.bad-lines', { file, detail }),
  letters: ({ file, line, letters }) => msg('mods:problem.letters', { file, line, letters }),
  'letters-japanese': ({ line, letters }) => msg('mods:problem.letters-japanese', { line, letters }),
  'bad-room': ({ file, detail }) => msg('mods:problem.bad-room', { file, detail }),
  'room-like': ({ file, room }) => msg('mods:problem.room-like', { file, room }),
  'room-object': ({ file, object }) => msg('mods:problem.room-object', { file, object }),
  'room-outside': ({ file, object, at }) => msg('mods:problem.room-outside', { file, object, at }),
  'room-person': ({ file, type }) => msg('mods:problem.room-person', { file, type }),
};

export { PROBLEM_TEXTS };
