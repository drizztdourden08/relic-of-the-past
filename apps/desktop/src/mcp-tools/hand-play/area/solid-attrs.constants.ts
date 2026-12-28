/* @layer renderer-app @kind constants */
const range = (from: number, to: number): number[] => Array.from({ length: to - from + 1 }, (_unused, at) => from + at);

const SHARED_SOLIDS = [
  0x01, 0x02, 0x03, 0x26, 0x27, 0x43, 0x46, 0x63, 0x67,
  ...range(0x10, 0x13), ...range(0x18, 0x1b), ...range(0x50, 0x5d), ...range(0x70, 0x7f), ...range(0xc0, 0xcf), ...range(0xf0, 0xff),
];

const INDOOR_SOLIDS: ReadonlySet<number> = new Set([...SHARED_SOLIDS, 0x04, 0x0b, ...range(0x6c, 0x6f)]);
const OUTDOOR_SOLIDS: ReadonlySet<number> = new Set([...SHARED_SOLIDS, 0x42]);

const PASSED_KINDS: ReadonlySet<string> = new Set([
  'bush', 'sign', 'light-rock', 'dark-rock', 'big-light-rock', 'big-dark-rock', 'bonk-rocks', 'hammer-peg', 'pot', 'push-block',
  'raised-peg',
]);

const OBJECT_OPENERS: Readonly<Record<string, string>> = {
  'raised-peg': 'a hit on the crystal switch',
  'push-block': 'a push: it slides one block length away from Link, and only once',
};

export { INDOOR_SOLIDS, OUTDOOR_SOLIDS, OBJECT_OPENERS, PASSED_KINDS };
