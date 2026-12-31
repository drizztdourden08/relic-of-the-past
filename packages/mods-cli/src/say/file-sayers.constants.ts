/* @layer packages @kind constants */
import { FILE_ENDINGS, MOD_SCRIPT_BYTES, MOD_TEXT_BYTES, PICTURE_BYTES, RMOD_LIMITS } from '@rotp/mods/reference';
import type { MusicFault } from '@rotp/mods';
import type { Said, Sayers } from './said.type';
import { JSON_SAID } from './json-said.constants';

const PACK_ADVICE: readonly (readonly [pattern: RegExp, write: string])[] = [
  [/^(?:piece|layout)\b/, 'what "rotp-mod guide hud-pieces" shows for this place.'],
  [/names pack/, 'what "rotp-mod guide content" says under "Inside a names pack". The keys stand in "rotp-mod list names".'],
  [/sprite pack/, 'every field that "rotp-mod guide content" names under "Inside a sprites pack", none besides, and exactly 15 colours such as "#2a0505" in each palette.'],
];
const MUSIC_FAULTS: Readonly<Record<MusicFault, Said>> = {
  file: { wrong: 'The pack has no sound file', write: 'the file beside pack.json, or its right name in "files".' },
  sound: { wrong: 'This is not a sound file inside:', write: 'a real sound file of the kind its ending says.' },
  track: { wrong: 'The game has no song', write: 'a "trackNum" from "rotp-mod list songs".' },
  mode: { wrong: 'A layer has no way to play called', write: '"loop", "once", "random" or "interval" as "kind" of "mode".' },
};

const MEGABYTE = 1024 * 1024;

const FILE_SAYERS: Sayers<'not-json' | 'json-syntax' | 'missing-file' | 'too-large' | 'not-a-mod' | 'damaged' | 'bad-file' | 'bad-content' | 'bad-picture' | 'unknown-target' | 'music-fault' | 'palette-fault'> = {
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
  'bad-content': ({ detail }) => ({ wrong: detail, write: PACK_ADVICE.find(([pattern]) => pattern.test(detail))?.[1] ?? 'what "rotp-mod guide content" says about this pack.' }),
  'bad-picture': ({ detail }) => ({ wrong: `The picture is not a ${detail} file inside.`, write: 'a real png, jpg or webp picture with the matching ending.' }),
  'palette-fault': ({ target, detail }) => ({ wrong: `The palette "${detail}" of ${target} is not a list of 15 colours.`, write: 'exactly 15 colours such as "#2a0505".' }),
  'music-fault': ({ what, detail }) => ({ wrong: `${MUSIC_FAULTS[what].wrong} ${detail}.`, write: MUSIC_FAULTS[what].write }),
  'unknown-target': ({ detail }) => ({ wrong: `The game has no sprite or palette "${detail}".`, write: 'a target and a palette from "rotp-mod list sprites".' }),
};

export { FILE_SAYERS };
