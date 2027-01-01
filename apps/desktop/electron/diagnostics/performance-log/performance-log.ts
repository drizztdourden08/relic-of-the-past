/* @layer electron-main @kind logic */
import { appendFile, mkdir, rename, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { BATCH_BYTES, BATCH_RECORDS, FILE_BYTES, LAST_ARCHIVE } from './limits.constants';
import { performanceDirectory } from './performance-directory';

const jsonLines = (records: readonly object[]): string => {
  if (!Array.isArray(records) || !records.length || records.length > BATCH_RECORDS) throw new Error('Invalid performance log batch');
  const lines = records.map((record: unknown) => {
    if (typeof record !== 'object' || !record || Array.isArray(record)) throw new Error('Invalid performance log record');
    return JSON.stringify(record);
  });
  const data = lines.concat('').join('\n');
  if (Buffer.byteLength(data) > BATCH_BYTES) throw new Error('Performance log batch too large');
  return data;
};

const missing = (error: unknown): boolean => (error as NodeJS.ErrnoException).code === 'ENOENT';

const logFile = (dir: string, generation: number): string => join(dir, generation === 0 ? 'frames.jsonl' : `frames.${generation}.jsonl`);

const rotate = async (dir: string): Promise<void> => {
  for (let generation = LAST_ARCHIVE; generation > 0; generation--) {
    try {
      await rename(logFile(dir, generation - 1), logFile(dir, generation));
    } catch (error) {
      if (!missing(error)) throw error;
    }
  }
};

const append = async (dir: string, data: string): Promise<void> => {
  await mkdir(dir, { recursive: true });
  const file = logFile(dir, 0);
  const size = await stat(file).then(entry => entry.size).catch((error: unknown) => {
    if (!missing(error)) throw error;
    return 0;
  });
  if (size + Buffer.byteLength(data) > FILE_BYTES) await rotate(dir);
  await appendFile(file, data, 'utf8');
};

const pending = new Map<string, Promise<void>>();

const appendPerformanceBatch = async (profilesDir: string, profileId: string, records: readonly object[]): Promise<void> => {
  const dir = performanceDirectory(profilesDir, profileId);
  const data = jsonLines(records);
  const previous = pending.get(dir) ?? Promise.resolve();
  const write = previous.then(() => append(dir, data), () => append(dir, data));
  pending.set(dir, write);
  try {
    await write;
  } finally {
    if (pending.get(dir) === write) pending.delete(dir);
  }
};

export { appendPerformanceBatch };
