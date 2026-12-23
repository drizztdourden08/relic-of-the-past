/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { confirmDelete, getPlatform, useT } from '@drizztdourden08/brock-react';
import { copyRefusal } from '@rotp/hub-contracts';
import { DEFAULT_LAYOUT } from '@rotp/hud';
import { RHUD_EXTENSION } from '@rotp/packs';
import type { InstalledHudPack } from '@rotp/packs';
import { copyLayout } from '@app/hud/hud-copy';
import { afterHudRemoved, importHud, removeImportedHud } from '@app/hud/hud-pack-actions';
import { saveCustomLayout } from '@app/hud/layout-document-io';
import { layoutLabel } from '@app/hud-layout-editing/layout-label';
import { useInstalledActions } from '@app/hooks/useInstalledActions';
import { useInstalledKind } from '@app/hooks/useInstalledKind';
import type { HudPacksHost } from '../HudPacks.type';
import { freeCopyName } from './free-copy-name';
import { useTask } from './useTask';

const useHudShelf = (host: HudPacksHost) => {
  const t = useT();
  const { layout, draft, glyphs, inUse, actions } = host;
  const { busy, notice, run } = useTask();
  const { packFor } = useInstalledKind('hud', null);
  const { uninstall } = useInstalledActions();

  const reload = useCallback(async () => {
    await draft.refreshLayouts();
    await glyphs.refresh();
  }, [draft, glyphs]);

  const importFile = useCallback(() => run(async () => {
    const picked = await getPlatform().filePicker.pickFile({ extensions: [RHUD_EXTENSION], anyType: 'mobile' });
    if (!picked) return null;
    const { name } = await importHud(picked.bytes);
    await reload();
    return t('hud-editor:packs.imported', { name });
  }), [reload, run, t]);

  const copy = useCallback((hud: InstalledHudPack) => run(async () => {
    const name = freeCopyName(t('hud-editor:inspector.copy-name', { name: hud.summary.name }), draft.layouts);
    const saved = await saveCustomLayout(await copyLayout(hud.layout, name));
    await reload();
    actions.open(saved);
    return t('hud-editor:packs.copied', { name });
  }), [actions, draft, reload, run, t]);

  const remove = useCallback((hud: InstalledHudPack) => run(async () => {
    const { id, layoutId, name } = hud.summary;
    const consequence = t('hud-editor:delete.consequence', { base: layoutLabel(DEFAULT_LAYOUT, t) });
    if (!(await confirmDelete({ what: name, consequence }))) return null;
    const installed = packFor(id);
    if (!installed) await removeImportedHud(hud);
    else if (await uninstall(installed)) await afterHudRemoved(hud);
    else throw new Error(t('hud-editor:packs.delete-failed', { name }));
    if (inUse.layoutId === layoutId) inUse.choose(DEFAULT_LAYOUT.id);
    if (layout.id === layoutId) draft.open(DEFAULT_LAYOUT);
    await reload();
    return t('hud-editor:packs.deleted', { name });
  }), [draft, inUse, layout.id, packFor, reload, run, t, uninstall]);

  const refusalOf = (hud: InstalledHudPack) => copyRefusal(packFor(hud.summary.id)?.origin.license ?? hud.summary.license);

  return { busy, notice, importFile, copy, refusalOf, remove, isInstalled: (id: string) => packFor(id) !== null };
};

export { useHudShelf };
