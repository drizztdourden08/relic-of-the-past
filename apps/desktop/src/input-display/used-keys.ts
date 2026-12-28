/* @layer renderer-lib @kind logic */
import type { CoreBindings, InputBinding, ModernBindings } from '@rotp/game-data';
import type { DisplayMapping } from './input-display.type';

const modernBound = ({ core, slots }: ModernBindings): InputBinding[] => {
  const verbs: Partial<Record<keyof CoreBindings, InputBinding>> = core;
  const bound = Object.values<InputBinding | undefined>(verbs).flatMap((binding) => binding ?? []);
  return [...bound, ...slots.map(({ binding }) => binding)];
};

const boundTo = ({ profile, scheme, bindings, others }: DisplayMapping): InputBinding[] => {
  const modern = scheme === 'modern' && bindings ? modernBound(bindings) : null;
  return [...(modern ?? profile?.mappings.map(({ binding }) => binding) ?? []), ...others];
};

const usedKeys = (mapping: DisplayMapping | null): string[] => {
  const bindings = mapping ? boundTo(mapping) : [];
  return [...new Set(bindings.flatMap((binding) => (binding.type === 'keyboard' ? [binding.code] : [])))];
};

export { usedKeys };
