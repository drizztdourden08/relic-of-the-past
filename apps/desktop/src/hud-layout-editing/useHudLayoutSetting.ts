/* @layer renderer-components @kind hook */
import { useHudLayouts } from '@app/hooks/useHudLayouts';
import { useEditorSchemes } from './useEditorSchemes';
import { useLayoutInUseChoice } from './useLayoutInUseChoice';

const useHudLayoutSetting = () => {
  const inUse = useLayoutInUseChoice(useEditorSchemes());
  const layouts = useHudLayouts();

  return { inUse, layouts };
};

export { useHudLayoutSetting };
