/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { getPlatform, useT, useText } from '@drizztdourden08/brock-react';
import { LICENSES } from '@rotp/hub-contracts';
import type { HudPackMeta } from '@rotp/hub-contracts';
import { RHUD_EXTENSION, layoutRefsOf, slugHudPackId } from '@rotp/packs';
import { exportHud } from '@app/hud/hud-pack-actions';
import { FIRST_VERSION } from '../HudPacks.constants';
import type { HudPacksCheckedProps } from '../HudPacks.type';
import { rowsLeft } from '../ship-list';
import { factsRow } from './facts-row';
import { useShipFixes } from './useShipFixes';
import { useTask } from './useTask';

const useHudExport = (props: HudPacksCheckedProps) => {
  const { host, rows: layoutRows, onPanel } = props;
  const { layout } = host;
  const t = useT();
  const text = useText();
  const { busy, notice, run } = useTask();
  const [facts, setFacts] = useState<Omit<HudPackMeta, 'id'>>(() => ({
    name: layout.name, author: '', version: FIRST_VERSION, license: LICENSES[0]?.id ?? '', description: '',
  }));

  const leave = useCallback(() => onPanel('closed'), [onPanel]);
  const fixes = useShipFixes(host, leave);
  const rows = useMemo(() => [...layoutRows, factsRow(facts, { t, text })], [facts, layoutRows, t, text]);
  const left = rowsLeft(rows);
  const sprites = useMemo(() => layoutRefsOf(layout).sprites, [layout]);
  const fileName = `${slugHudPackId(facts.name)}.${RHUD_EXTENSION}`;

  const setFact = useCallback((key: keyof typeof facts, value: string) => {
    setFacts((current) => ({ ...current, [key]: value }));
  }, []);

  const save = useCallback(() => run(async () => {
    const bytes = await exportHud(layout, facts);
    const result = await getPlatform().filePicker.saveFile({ name: fileName, bytes, extensions: [RHUD_EXTENSION] });
    if (result.error) throw new Error(result.error);
    return result.saved ? t('hud-editor:packs.exported', { name: result.name ?? fileName }) : null;
  }), [facts, fileName, layout, run, t]);

  return { facts, setFact, rows, left, fixes, sprites, fileName, ready: left === 0 && !busy, notice, save };
};

export { useHudExport };
