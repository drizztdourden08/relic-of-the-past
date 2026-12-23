/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { getPlatform, useT } from '@drizztdourden08/brock-react';
import { LICENSES } from '@rotp/hub-contracts';
import type { HudPackMeta } from '@rotp/hub-contracts';
import { checkShippable, DEFAULT_LAYOUT } from '@rotp/hud';
import { RHUD_EXTENSION, layoutRefsOf, slugHudPackId } from '@rotp/packs';
import { fallbackLayout } from '@app/hud/layout-document-io';
import { exportHud } from '@app/hud/hud-pack-actions';
import { FIRST_VERSION, NOTICES_ROOT } from '../HudPacks.constants';
import type { HudPacksHost } from '../HudPacks.type';
import { useTask } from './useTask';

const useHudExport = (host: HudPacksHost, onLeave: () => void) => {
  const t = useT();
  const { layout, draft, root } = host;
  const { busy, notice, run } = useTask();
  const [facts, setFacts] = useState<Omit<HudPackMeta, 'id'>>(() => ({
    name: layout.name, author: '', version: FIRST_VERSION, license: LICENSES[0]?.id ?? '', description: '',
  }));

  const problems = useMemo(() => checkShippable(layout), [layout]);
  const sprites = useMemo(() => layoutRefsOf(layout).sprites, [layout]);
  const fileName = `${slugHudPackId(facts.name)}.${RHUD_EXTENSION}`;
  const filled = [facts.name, facts.author, facts.version].every((text) => text.trim() !== '');
  const ready = filled && problems.length === 0 && !busy;

  const setFact = useCallback((key: keyof typeof facts, value: string) => {
    setFacts((current) => ({ ...current, [key]: value }));
  }, []);

  const goTo = useCallback((key: string) => {
    root.open(key);
    onLeave();
  }, [onLeave, root]);

  const addNotices = useCallback(() => {
    const notices = fallbackLayout(layout).notices ?? DEFAULT_LAYOUT.notices;
    draft.apply((doc) => ({ ...doc, notices: structuredClone(notices) }));
    goTo(NOTICES_ROOT);
  }, [draft, goTo, layout]);

  const save = useCallback(() => run(async () => {
    const bytes = await exportHud(layout, facts);
    const result = await getPlatform().filePicker.saveFile({ name: fileName, bytes, extensions: [RHUD_EXTENSION] });
    if (result.error) throw new Error(result.error);
    return result.saved ? t('hud-editor:packs.exported', { name: result.name ?? fileName }) : null;
  }), [facts, fileName, layout, run, t]);

  return { facts, setFact, problems, sprites, fileName, ready, notice, goTo, addNotices, save };
};

export { useHudExport };
