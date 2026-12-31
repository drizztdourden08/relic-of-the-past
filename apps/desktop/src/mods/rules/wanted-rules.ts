/* @layer renderer-other @kind logic */
import type { ReadMod } from '@rotp/mods';
import type { ModValues } from '@app/stores/mods-store';
import type { WantedRules } from './rules.type';

interface RulesFacts {
  order: readonly string[];
  running: readonly string[];
  found: readonly ReadMod[];
  values: Readonly<Record<string, ModValues>>;
}

const wantedRules = ({ order, running, found, values }: RulesFacts): WantedRules[] =>
  order.filter((id) => running.includes(id)).flatMap((id) => {
    const one = found.find((read) => read.id === id);
    if (one === undefined || !one.ok || one.mod.rules === null) return [];
    const { rules: code, manifest } = one.mod;
    const allowed = manifest.access.flatMap((access) => (access.kind === 'game.rules' ? access.hooks : []));
    return [{ id, code, allowed, settings: values[id] ?? {} }];
  });

export { wantedRules };
