/* @layer packages @kind constants */
const PLAY_MODES: ReadonlySet<unknown> = new Set(['loop', 'once', 'random', 'interval']);

const starts = (text: string) => (bytes: Uint8Array): boolean => [...text].every((letter, at) => bytes[at] === letter.charCodeAt(0));

const SOUND_MARKS: Readonly<Record<string, (bytes: Uint8Array) => boolean>> = {
  wav: starts('RIFF'),
  ogg: starts('OggS'),
  opus: starts('OggS'),
  flac: starts('fLaC'),
  pcm: starts('MSU1'),
  mp3: (bytes) => starts('ID3')(bytes) || (bytes[0] === 0xff && ((bytes[1] ?? 0) & 0xe0) === 0xe0),
};

const MANIFEST = 'pack.json';

export { MANIFEST, PLAY_MODES, SOUND_MARKS };
