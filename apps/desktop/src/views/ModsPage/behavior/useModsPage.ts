/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useMemo } from 'react';
import { hostApi, useProfilesStore, useSettings, useText } from '@drizztdourden08/brock-react';
import { clashesOf } from '@rotp/mods';
import type { ModPack } from '@rotp/mods';
import type { AppSettings } from '@app/settings.type';
import { useHudLayoutSetting } from '@app/hud-layout-editing/useHudLayoutSetting';
import { takePack } from '@app/mods/content/take-pack';
import { askForFile } from '@app/mods/install/ask-for-file';
import { swapMods } from '@app/mods/order/swap-mods';
import { addExampleMod } from '@app/mods/run/add-example-mod';
import { modsOffReason } from '@app/mods/run/mods-off-reason';
import { readMods } from '@app/mods/run/read-mods';
import { startWatch } from '@app/mods/start/start-watch';
import { useModsStore } from '@app/stores/mods-store';
import { MODS_DOMAIN, NO_MODS } from '../ModsPage.constants';
import { listOfMods } from './list-of-mods';
import { rowNotes } from './row-notes';

const useModsPage = () => {
  const text = useText();
  const { settings, patch } = useSettings<AppSettings>();
  const profile = useProfilesStore((store) => store.active);
  const state = useModsStore();
  const { read, found, about, contents, crashed } = state;
  const on = profile?.mods ?? NO_MODS;
  const spritesShown = settings.spriteReplacement;
  const isSeed = profile?.randomizer !== undefined;

  useEffect(() => { if (!read) void readMods(); }, [read]);

  const rows = useMemo(() => {
    const clashes = clashesOf(on.map((id) => ({ id, claims: contents[id]?.claims ?? [] })));
    return listOfMods(found, on).map(({ mod, place }) => ({
      mod,
      place,
      notes: rowNotes({ mod, on, clashes, state, spritesShown, isSeed, text }),
      earlier: (about[mod.id]?.kept ?? []).filter(({ version }) => version !== mod.manifest.version),
    }));
  }, [about, contents, found, on, spritesShown, isSeed, state, text]);

  const swapNext = useCallback((id: string, step: -1 | 1) => {
    const other = on[on.indexOf(id) + step];
    if (other !== undefined) void swapMods(id, other);
  }, [on]);
  const drop = useCallback((files: File[]) => {
    void (async () => { for (const file of files) await askForFile(file.name, new Uint8Array(await file.arrayBuffer()), text); })();
  }, [text]);
  const { inUse: { choose } } = useHudLayoutSetting();
  const take = useCallback((pack: ModPack) => {
    void takePack(pack, { chooseLayout: choose, wear: (linkSprite) => patch({ linkSprite }) });
  }, [choose, patch]);
  const lookAgain = useCallback(() => void readMods(), []);
  const addExample = useCallback(() => void addExampleMod().then(() => readMods()), []);
  const startOthers = useCallback(() => { void startWatch.begin(on).then(() => useModsStore.setState({ crashed: null })); }, [on]);
  const api = hostApi();
  const openFolder = api === null ? null : () => void api.revealDataDomain(MODS_DOMAIN);

  return {
    rows, count: on.length, broken: found.flatMap((one) => (one.ok ? [] : [one])), off: modsOffReason(profile, settings, crashed !== null), crashed,
    swapNext, take, drop, lookAgain, addExample, startOthers, openFolder,
  };
};

export { useModsPage };
