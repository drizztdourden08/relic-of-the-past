/* @layer renderer-app @kind logic */
import { aboutMod, changesTexts, colourClaims, listMods, prepareContent } from '@rotp/mods';
import type { ModContent, ReadMod } from '@rotp/mods';
import { changeText } from '@app/storage/assets-store';
import { platformFiles } from '@app/storage/platform-files';
import { useModsStore } from '@app/stores/mods-store';
import { markSpritePacksChanged } from '@app/stores/sprite-packs-store';

let last: Promise<void> = Promise.resolve();

const withContent = async (one: ReadMod, prepares: boolean): Promise<{ one: ReadMod; content: ModContent | null }> => {
  if (!one.ok || !prepares) return { one, content: null };
  try {
    const files = platformFiles();
    const prepare = (): Promise<ModContent> => prepareContent(files, one.mod);
    return { one, content: await (await changesTexts(files, one.mod) ? changeText(prepare) : prepare()) };
  } catch (error) {
    return { one: { ok: false, id: one.id, problem: { kind: 'bad-content', detail: error instanceof Error ? error.message : String(error) } }, content: null };
  }
};

const readAll = async (prepares: boolean): Promise<void> => {
  const files = platformFiles();
  const read: Awaited<ReturnType<typeof withContent>>[] = [];
  for (const one of await listMods(files)) read.push(await withContent(one, prepares));
  const about = await Promise.all(read.map(async ({ one }) => [one.id, await aboutMod.read(files, one.id)] as const));
  const contents = Object.fromEntries(read.flatMap(({ one, content }) => (content === null || !one.ok ? [] : [[one.id, { ...content, claims: [...content.claims, ...colourClaims(one.mod.manifest)] }]])));
  const before = useModsStore.getState().contents;
  const changed = Object.entries(contents).some(([id, { key }]) => before[id]?.key !== key);
  useModsStore.setState({
    found: read.map(({ one }) => one),
    about: Object.fromEntries(about),
    contents,
    read: true,
  });
  if (changed) markSpritePacksChanged();
};

const readMods = ({ prepares = true } = {}): Promise<void> => {
  last = last.catch(() => undefined).then(() => readAll(prepares));
  return last;
};

export { readMods };
