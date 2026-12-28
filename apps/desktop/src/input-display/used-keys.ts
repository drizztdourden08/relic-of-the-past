/* @layer renderer-lib @kind logic */
import type { InputBinding } from '@rotp/game-data';
import type { DisplayMapping } from './input-display.type';

const boundTo = ({ profile, scheme, bindings, others }: DisplayMapping): InputBinding[] => {
  const modern = scheme === 'modern' && bindings ? [...Object.values(bindings.core), ...bindings.slots.map(({ binding }) => binding)] : null;
  return [...(modern ?? profile?.mappings.map(({ binding }) => binding) ?? []), ...others];
};

const usedKeys = (mapping: DisplayMapping | null): string[] => {
  const bindings = mapping ? boundTo(mapping) : [];
  return [...new Set(bindings.flatMap((binding) => (binding.type === 'keyboard' ? [binding.code] : [])))];
};

export { usedKeys };
