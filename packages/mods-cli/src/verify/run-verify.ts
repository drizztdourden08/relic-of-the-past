/* @layer packages @kind logic */
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ROOT } from '../build/root.constants';
import { writeFiles } from '../files/write-files';
import { checkEntries } from './check-entries';
import { exampleMods } from './example-mods';
import { say } from '../say/say';
import { sayWrong } from '../say/say-wrong';
import { madeMods } from './made-mods';
import { AT_ONCE, EXAMPLES, TOOL } from './run-verify.constants';
import { tryMod } from './try-mod';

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
    sayWrong(faults.join('\n'));
    process.exitCode = 1;
  } else say(`rotp-mod: ${count} mods checked and packed. Every call and every field has its entry in the guide.`);
} finally {
  rmSync(place, { recursive: true, force: true });
}
