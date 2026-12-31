/* @layer packages @kind logic */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { languagePack } from './language-pack';
import { run } from './try-tool';
import type { WaitingMod } from './waiting-mod.type';

const KINDS_RE = /kinds: (.+)$/m;

const madeMods = async (tool: string, place: string, examples: string): Promise<WaitingMod[]> => {
  const { stdout } = await run(process.execPath, [tool, '--help']);
  const kinds = KINDS_RE.exec(stdout)?.[1]?.split(', ') ?? [];
  if (kinds.length === 0) throw new Error('The help names no kinds of mods.');
  const language = join(place, 'trial.rlang');
  writeFileSync(language, await languagePack());
  const packs: Readonly<Record<string, string>> = { character: join(examples, 'packs/tiny-character.rsp'), 'hud-layout': join(examples, 'packs/tiny-hud.rhud'), language };
  return Promise.all(kinds.map(async (kind) => {
    const folder = join(place, `kind-${kind}`);
    const pack = packs[kind];
    await run(process.execPath, [tool, 'new', folder, '--from', kind, ...(pack === undefined ? [] : ['--pack', pack])]);
    return { name: `kind-${kind}`, folder, expected: [], isWhole: true };
  }));
};

export { madeMods };
