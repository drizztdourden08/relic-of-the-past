/* @layer packages @kind constants */
import { FILE_ENDINGS, MOD_SCRIPT_BYTES, MOD_TEXT_BYTES, PICTURE_BYTES, RMOD_LIMITS } from '@rotp/mods/reference';
import type { Sayers } from './said.type';
import { JSON_SAID } from './json-said.constants';

const HUD_FAULT_RE = /^(?:piece|layout)\b/;
const MEGABYTE = 1024 * 1024;

const FILE_SAYERS: Sayers<'not-json' | 'json-syntax' | 'missing-file' | 'too-large' | 'not-a-mod' | 'damaged' | 'bad-file' | 'bad-content' | 'bad-picture' | 'unknown-target'> = {
  'not-json': ({ detail }) => ({ wrong: `This is not valid JSON. ${detail}`, write: 'valid JSON: names and texts in "quotes", no comma after the last entry, no comments.' }),
  'json-syntax': ({ reason }) => ({ ...JSON_SAID[reason] }),
  'missing-file': ({ detail }) => ({ wrong: `The file ${detail} is missing.`, write: `the file ${detail}, or another path. Large and small letters count.` }),
  'too-large': ({ detail }) => ({
    wrong: detail === '' ? 'The mod is too large.' : `${detail} is too large.`,
    write: `less: ${RMOD_LIMITS.bytes / MEGABYTE} MB packed, ${RMOD_LIMITS.unpackedBytes / MEGABYTE} MB unpacked and ${RMOD_LIMITS.files} files for a mod, ${MOD_SCRIPT_BYTES / MEGABYTE} MB for a script, ${MOD_TEXT_BYTES / 1024} KB for a file of texts or a HUD piece, ${PICTURE_BYTES / MEGABYTE} MB for the picture.`,
  }),
  'not-a-mod': () => ({ wrong: 'This file is not a mod.', write: 'a file that "rotp-mod pack" made.' }),
  damaged: ({ detail }) => ({ wrong: `The file is damaged. ${detail}`.trim(), write: 'the file anew with "rotp-mod pack".' }),
  'bad-file': ({ detail }) => ({ wrong: `A mod cannot hold the file ${detail}.`, write: `a name of letters, digits, "_", "-" and "." with one of these endings: ${[...FILE_ENDINGS].join(' ')}. No two names may differ only in large and small letters. Files whose name begins with "." are left out.` }),
  'bad-content': ({ detail }) => ({ wrong: detail, write: HUD_FAULT_RE.test(detail) ? 'what "rotp-mod guide hud-pieces" shows for this place.' : 'what "rotp-mod guide content" says about this pack. The keys of names stand in "rotp-mod list names".' }),
  'bad-picture': ({ detail }) => ({ wrong: `The picture is not a ${detail} file inside.`, write: 'a real png, jpg or webp picture with the matching ending.' }),
  'unknown-target': ({ detail }) => ({ wrong: `The game has no sprite or palette "${detail}".`, write: 'a target and a palette from "rotp-mod list sprites".' }),
};

export { FILE_SAYERS };
