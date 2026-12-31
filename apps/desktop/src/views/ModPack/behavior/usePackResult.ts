/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { packMod } from '@rotp/mods';
import type { PickedMod } from '@app/mods/pack/picked-mod.type';
import { ruleEngine } from '@app/mods/rules/rule-engine';
import { CHECK_AFTER_MS } from '../ModPack.constants';
import type { PackForm, Packed } from '../ModPack.type';

const filled = (value: string): string | undefined => (value.trim() === '' ? undefined : value.trim());

const packed = async ({ files }: PickedMod, { name, version, changes, picture }: PackForm): Promise<Packed> => {
  const engine = await ruleEngine().catch(() => undefined);
  return packMod(files, { name: filled(name), version: filled(version), changes: filled(changes), picture }, { engine });
};

const usePackResult = (picked: PickedMod | null, form: PackForm): Packed => {
  const [result, setResult] = useState<Packed>(null);

  useEffect(() => {
    setResult(null);
    if (picked === null) return undefined;
    let isCurrent = true;
    const timer = setTimeout(() => {
      void packed(picked, form).then((next) => { if (isCurrent) setResult(next); });
    }, CHECK_AFTER_MS);
    return () => {
      isCurrent = false;
      clearTimeout(timer);
    };
  }, [form, picked]);

  return result;
};

export { usePackResult };
