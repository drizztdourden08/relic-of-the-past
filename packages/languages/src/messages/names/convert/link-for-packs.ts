/* @layer shared-game @kind logic */
import type { LanguageSet } from '../../types';
import { nameCatalog } from '../catalog/name-catalog';
import { layerNames } from '../resolve/layer-names';
import type { PackNames } from '../resolve/name-layers.type';
import { applyConversion } from './apply-conversion';
import { planConversion } from './plan-conversion';

const linkedKeys = ({ dialogue }: LanguageSet): ReadonlySet<string> =>
  new Set(dialogue.flatMap(({ tokens }) => tokens.flatMap((token) => (token.t === 'ref' ? [token.key] : []))));

const linkForPacks = (set: LanguageSet, packs: PackNames[]): LanguageSet => {
  if (packs.length === 0) return set;
  const catalog = nameCatalog.all();
  const index = layerNames({ catalog, set, packs });
  const linked = linkedKeys(set);
  const isRenamed = (key: string): boolean => !linked.has(key) && index.get(key)?.layers[0]?.source.from === 'pack';
  if (![...index.keys()].some(isRenamed)) return set;

  const plan = planConversion(set, catalog);
  const accept = Object.fromEntries(plan.matches.map(({ id, key }) => [id, plan.accept[id] === true && isRenamed(key)]));
  return applyConversion(set, { ...plan, accept }).set;
};

export { linkForPacks };
