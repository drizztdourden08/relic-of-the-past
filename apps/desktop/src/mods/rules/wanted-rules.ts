/* @layer renderer-other @kind logic */
import { numbersOfMod } from '../world/numbers-of-mod';
import type { RulesFacts, WantedRules } from './rules.type';

const wantedRules = ({ order, running, found, values }: RulesFacts): WantedRules[] =>
  order.filter((id) => running.includes(id)).flatMap((id) => {
    const one = found.find((read) => read.id === id);
    if (one === undefined || !one.ok || one.mod.rules === null) return [];
    const { rules: code, manifest } = one.mod;
    const allowed = manifest.access.flatMap((access) => (access.kind === 'game.rules' ? access.hooks : []));
    return [{ id, version: manifest.version, code, allowed, settings: values[id] ?? {}, numbers: numbersOfMod(id) }];
  });

export { wantedRules };
