/* @layer renderer-components @kind hook */
import { useT, useText } from '@drizztdourden08/brock-react';
import { useState, useEffect, useCallback } from 'react';
import type { RomImportResult, RomKind, SupplementStatus } from '@rotp/roms';
import { ROM_KINDS } from '@rotp/roms';
import * as romsStore from '@app/storage/roms-store';
import { errorText } from '@app/storage/localized-error';
import type { RomDetail } from './rom-detail.type';
import type { ImportMessageParams, RomImportOutcome, UseRomManagerParams } from './rom-manager.type';

const importMessage = ({ kind, romFile, alreadyExists, t, text }: ImportMessageParams): string =>
  alreadyExists ? t('data-manager:rom-manager.already-imported', { kind: text(ROM_KINDS[kind].label) }) : t('data-manager:rom-manager.imported', { name: romFile });

const importFromUrl = async (url: string, kind: RomKind, text: ImportMessageParams['text']): Promise<RomImportResult> => {
  try {
    return await romsStore.importUrl(url, kind);
  } catch (err) {
    return { success: false, romFile: '', error: text(errorText(err)) };
  }
};

const useRomManager = (params: UseRomManagerParams) => {
  const { romStatuses, onRefresh, onExtractAssets } = params;
  const t = useT();
  const text = useText();
  const [activeKind, setActiveKind] = useState<RomKind>('snes-alttp');
  const [supplements, setSupplements] = useState<SupplementStatus[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [detail, setDetail] = useState<RomDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const refreshSupplements = useCallback(() => {
    void romsStore.listSupplements().then(setSupplements);
  }, []);

  useEffect(() => { refreshSupplements(); }, [romStatuses, refreshSupplements]);

  useEffect(() => {
    if (!selected) { setDetail(null); return; }
    setLoadingDetail(true);
    void romsStore.getRomInfo(selected).then((info) => {
      setDetail(info);
      setLoadingDetail(false);
    });
  }, [selected]);

  const triggerRebuild = useCallback((kind: RomKind, romFile: string) => {
    if (kind === 'snes-alttp') {
      void onExtractAssets(romFile);
      return;
    }
    romStatuses.filter((base) => base.hasAssets).forEach((base) => { void onExtractAssets(base.romFile); });
  }, [romStatuses, onExtractAssets]);

  const settleImport = useCallback((result: Awaited<ReturnType<typeof romsStore.importUrl>>, failure: string): RomImportOutcome => {
    if (!result.success) return { success: false, message: result.error ?? failure };
    onRefresh();
    if (!result.alreadyExists) triggerRebuild(activeKind, result.romFile);
    return { success: true, id: result.romFile, message: importMessage({ kind: activeKind, romFile: result.romFile, alreadyExists: Boolean(result.alreadyExists), t, text }) };
  }, [activeKind, onRefresh, triggerRebuild, t, text]);

  const handleUrlImport = useCallback(async (url: string) =>
    settleImport(await importFromUrl(url, activeKind, text), t('data-manager:rom-manager.download-failed')), [activeKind, settleImport, t, text]);

  const handleFileImport = useCallback(async (files: File[]): Promise<RomImportOutcome> => {
    const [file] = files;
    if (file === undefined) return { success: false, message: t('data-manager:rom-manager.no-file') };
    return settleImport(await romsStore.importFile(file, activeKind), t('data-manager:rom-manager.import-failed'));
  }, [activeKind, settleImport, t]);

  return {
    activeKind, setActiveKind,
    supplements,
    selected, setSelected,
    detail, loadingDetail,
    handleUrlImport, handleFileImport,
  };
};

export { useRomManager };
