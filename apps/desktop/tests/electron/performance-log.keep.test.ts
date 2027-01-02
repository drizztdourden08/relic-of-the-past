/* @layer tests @kind test */
import { mkdtemp, mkdir, readFile, readdir, rm, truncate, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { FILE_BYTES, BATCH_BYTES } from '../../electron/diagnostics/performance-log/limits.constants';
import { appendPerformanceBatch } from '../../electron/diagnostics/performance-log/performance-log';
import { performanceDirectory } from '../../electron/diagnostics/performance-log/performance-directory';

let profiles = '';
const profileId = 'free-roam';
const append = (records: readonly object[]) => appendPerformanceBatch(profiles, profileId, records);
const dir = () => performanceDirectory(profiles, profileId);
const active = () => join(dir(), 'frames.jsonl');

beforeEach(async () => { profiles = await mkdtemp(join(tmpdir(), 'rotp-performance-')); });
afterEach(async () => { await rm(profiles, { recursive: true, force: true }); });

describe('continuous frame log', { tags: ['critical'] }, () => {
  it('keeps overlapping batches in order and appends to an existing session file', async () => {
    await mkdir(dir(), { recursive: true });
    await writeFile(active(), '{"frame":0}\n');
    await Promise.all([append([{ frame: 1 }, { frame: 2 }]), append([{ frame: 3 }])]);
    const lines = (await readFile(active(), 'utf8')).trimEnd().split('\n');
    expect(lines).toEqual([0, 1, 2, 3].map(frame => JSON.stringify({ frame })));
  });

  it('rotates a full file and keeps only three archives during continuous use', async () => {
    await append([{ frame: 0 }]);
    for (let frame = 1; frame <= 5; frame++) {
      await truncate(active(), FILE_BYTES);
      await append([{ frame }]);
    }
    expect((await readdir(dir())).sort()).toEqual(['frames.1.jsonl', 'frames.2.jsonl', 'frames.3.jsonl', 'frames.jsonl']);
    for (const generation of [1, 2, 3]) {
      const bytes = await readFile(join(dir(), `frames.${generation}.jsonl`));
      expect(bytes.subarray(0, bytes.indexOf(10)).toString()).toBe(JSON.stringify({ frame: 5 - generation }));
    }
    expect((await readFile(active(), 'utf8')).trimEnd()).toBe(JSON.stringify({ frame: 5 }));
  });

  it('rejects invalid destinations and oversized batches before they create files', async () => {
    await expect(appendPerformanceBatch(profiles, '../another-profile', [{}])).rejects.toThrow('profile');
    await expect(append([{ label: 'a'.repeat(BATCH_BYTES) }])).rejects.toThrow('too large');
    expect(await readdir(profiles)).toEqual([]);
  });

  it('resumes writing after a filesystem failure', async () => {
    const profile = join(profiles, profileId);
    await writeFile(profile, 'occupied');
    await expect(append([{ frame: 1 }])).rejects.toThrow();
    await rm(profile);
    await append([{ frame: 2 }]);
    expect((await readFile(active(), 'utf8')).trimEnd()).toBe(JSON.stringify({ frame: 2 }));
  });
});
