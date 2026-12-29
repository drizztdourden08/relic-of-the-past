/* @layer packages @kind logic */
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import type { BuildChallenge, ByteRange, ChallengeAnswer, ChallengeRefusal } from '../challenge.type';
import type { ProgramFolder } from './node.type';
import { listProgramFiles } from './list-program-files';
import { MAX_CHALLENGE_BYTES, MAX_RANGES, NONCE, READ_BYTES } from './node.constants';

const isRange = (value: unknown): boolean => {
  if (value === null || typeof value !== 'object') return false;
  const { file, from, to } = value as Partial<ByteRange>;
  return typeof file === 'string' && Number.isSafeInteger(from) && Number.isSafeInteger(to) && Number(from) >= 0 && Number(to) > Number(from);
};

const badShape = ({ nonce, ranges }: BuildChallenge): ChallengeRefusal | null => {
  if (typeof nonce !== 'string' || !NONCE.test(nonce)) return 'nonce';
  if (!Array.isArray(ranges) || ranges.length === 0 || ranges.length > MAX_RANGES || !ranges.every(isRange)) return 'ranges';
  return ranges.reduce((sum, { from, to }) => sum + to - from, 0) > MAX_CHALLENGE_BYTES ? 'too-much' : null;
};

const badFile = async (program: ProgramFolder, ranges: ByteRange[]): Promise<ChallengeRefusal | null> => {
  const { root, fs } = program;
  const listed = await listProgramFiles(program);
  const known = new Set(listed.filter(({ isLink }) => !isLink).map(({ path }) => path));
  if (!ranges.every(({ file }) => known.has(file))) return 'unknown-file';
  const sizes = await Promise.all(ranges.map(async ({ file }) => (await fs.promises.stat(join(root, file))).size));
  return ranges.every(({ to }, index) => to <= (sizes[index] ?? 0)) ? null : 'outside-file';
};

const answerBuildChallenge = async (program: ProgramFolder, challenge: BuildChallenge): Promise<ChallengeAnswer> => {
  const { nonce, ranges } = challenge;
  const refused = badShape(challenge) ?? await badFile(program, ranges);
  if (refused !== null) return { refused };
  const hash = createHash('sha256').update(nonce, 'utf8');
  for (const { file, from, to } of ranges) {
    const bytes = program.fs.createReadStream(join(program.root, file), { start: from, end: to - 1, highWaterMark: READ_BYTES });
    for await (const chunk of bytes) hash.update(chunk as Uint8Array);
  }
  return { answer: hash.digest('hex') };
};

export { answerBuildChallenge };
