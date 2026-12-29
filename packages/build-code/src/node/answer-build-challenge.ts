/* @layer packages @kind logic */
import { join } from 'node:path';
import { BUILD_RANGES_MAX, BUILD_RANGE_BYTES_MAX } from '@drizztdourden08/archipelia-lobby-protocol';
import type { BuildChallenge, BuildRange } from '@drizztdourden08/archipelia-lobby-protocol';
import type { ChallengeAnswer, ChallengeRefusal } from '../challenge.type';
import type { ProgramFolder } from './node.type';
import { listProgramFiles } from './list-program-files';
import { rangesProofOf } from './ranges-proof-of';
import { readRange } from './read-range';

const isRange = ({ file, offset, length }: Partial<BuildRange>): boolean =>
  typeof file === 'string' && Number.isSafeInteger(offset) && Number.isSafeInteger(length) && Number(offset) >= 0 && Number(length) > 0;

const badShape = (ranges: BuildRange[]): ChallengeRefusal | null => {
  if (!Array.isArray(ranges) || ranges.length === 0 || ranges.length > BUILD_RANGES_MAX || !ranges.every(isRange)) return 'ranges';
  return ranges.some(({ length }) => length > BUILD_RANGE_BYTES_MAX) ? 'too-much' : null;
};

const badFile = async (program: ProgramFolder, ranges: BuildRange[]): Promise<ChallengeRefusal | null> => {
  const { root, fs } = program;
  const listed = await listProgramFiles(program);
  const known = new Set(listed.filter(({ isLink }) => !isLink).map(({ path }) => path));
  if (!ranges.every(({ file }) => known.has(file))) return 'unknown-file';
  const sizes = await Promise.all(ranges.map(async ({ file }) => (await fs.promises.stat(join(root, file))).size));
  return ranges.every(({ offset, length }, index) => offset + length <= (sizes[index] ?? 0)) ? null : 'outside-file';
};

const answerBuildChallenge = async (program: ProgramFolder, challenge: BuildChallenge): Promise<ChallengeAnswer> => {
  if (challenge.method !== 'ranges') return { refused: 'method' };
  const { id, nonce, ranges } = challenge;
  const refused = badShape(ranges) ?? await badFile(program, ranges);
  if (refused !== null) return { refused };
  return { hash: await rangesProofOf({ id, nonce, ranges }, (range) => readRange(program, range)) };
};

export { answerBuildChallenge };
