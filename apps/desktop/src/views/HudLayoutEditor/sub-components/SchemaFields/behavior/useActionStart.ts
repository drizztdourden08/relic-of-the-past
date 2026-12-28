/* @layer renderer-components @kind hook */
import { actionOf } from '@rotp/hud';
import { requiredValues } from '@app/hud-layout-editing/field-values';
import { useLayoutRefs } from '@app/hud-layout-editing/layout-refs';
import type { FieldBag } from '@app/hud-layout-editing/field-values';

const useActionStart = (): (name: string) => FieldBag => {
  const refs = useLayoutRefs();
  return (name) => ({ do: name, ...requiredValues(actionOf(name)?.fields ?? [], refs, 'action') });
};

export { useActionStart };
