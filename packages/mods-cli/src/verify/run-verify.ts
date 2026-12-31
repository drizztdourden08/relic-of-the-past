/* @layer packages @kind logic */
import { mkdtempSync, rmSync } from 'node:fs';
import { availableParallelism, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { writeFiles } from '../files/write-files';
import { checkEntries } from './check-entries';
import { exampleMods } from './example-mods';
import { madeMods } from './made-mods';
import { tryMod } from './try-tool';

const ROOT = resolve(import.meta.dirname, '../../../..');
const TOOL = join(ROOT, 'build/mods-cli/rotp-mod.mjs');
const EXAMPLES = join(ROOT, 'packages/mods-cli/examples');
const AT_ONCE = Math.max(2, Math.min(6, availableParallelism()));

const place = mkdtempSync(join(tmpdir(), 'rotp-mod-verify-'));
try {
  const faults = await checkEntries(ROOT);
  const waiting = [...await madeMods(TOOL, place, EXAMPLES)];
  for (const { name, files, expected } of exampleMods(EXAMPLES)) {
    const folder = join(place, 'examples', name);
    await writeFiles(folder, files);
    waiting.push({ name, folder, expected, isWhole: false });
  }
  const count = waiting.length;
  await Promise.all(Array.from({ length: AT_ONCE }, async () => {
    for (let next = waiting.shift(); next !== undefined; next = waiting.shift()) {
      const { name } = next;
      faults.push(...(await tryMod(TOOL, next)).map((fault) => `${name}: ${fault}`));
    }
  }));
  if (faults.length > 0) {
    console.error(faults.join('\n'));
    process.exitCode = 1;
  } else console.log(`rotp-mod: ${count} mods checked and packed. Every call and every field has its entry in the guide.`);
} finally {
  rmSync(place, { recursive: true, force: true });
}
