/* @layer renderer-hooks @kind logic */
import { useCallback, useMemo, useState } from 'react';
import type { StudioEntry, StudioPack, StudioPackageRequest } from '../SpriteStudio.type';
import { packagePlan } from './package-plan';
import { packageRows } from './package-rows';
import { usePreviewList } from './usePreviewList';

type PackageFields = Pick<StudioPackageRequest, 'name' | 'author' | 'license'>;

const usePackageForm = (packs: readonly StudioPack[], entries: readonly StudioEntry[], start: PackageFields) => {
  const rows = useMemo(() => packageRows(packs, entries), [entries, packs]);
  const [fields, setFields] = useState<PackageFields>(start);
  const [checked, setChecked] = useState<ReadonlySet<string>>(() => new Set(rows.filter((row) => row.allowed).map((row) => row.key)));
  const previewList = usePreviewList();
  const plan = useMemo(() => packagePlan(rows, checked, packs), [checked, packs, rows]);

  const setField = useCallback((field: keyof PackageFields, value: string) => {
    setFields((known) => ({ ...known, [field]: value }));
  }, []);

  const toggle = useCallback((key: string, on: boolean) => {
    setChecked((known) => new Set(on ? [...known, key] : [...known].filter((other) => other !== key)));
  }, []);

  const keepOnly = useCallback((target: string, packId: string) => {
    const dropped = new Set(rows.filter((row) => row.target === target && row.packId !== packId).map((row) => row.key));
    setChecked((known) => new Set([...known].filter((key) => !dropped.has(key))));
  }, [rows]);

  const filled = fields.name.trim() !== '' && fields.author.trim() !== '' && fields.license.trim() !== '';
  const request = useMemo((): StudioPackageRequest => ({ ...fields, previews: previewList.previews, picks: plan.picks }), [
    fields, plan.picks, previewList.previews,
  ]);

  return {
    rows, fields, setField, checked, toggle, keepOnly, plan, previewList, request,
    canMake: filled && plan.picks.length > 0 && plan.clashes.length === 0,
  };
};

export { usePackageForm };
