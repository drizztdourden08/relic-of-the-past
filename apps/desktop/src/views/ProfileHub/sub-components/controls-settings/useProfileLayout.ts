/* @layer renderer-components @kind hook */
import { DEFAULT_LAYOUT, layoutById } from '@rotp/hud';
import type { HudLayout } from '@rotp/hud';
import type { InputProfile } from '@rotp/input-mapping';
import { useHudLayouts } from '@app/hooks/useHudLayouts';

const useProfileLayout = (profile: InputProfile | null): HudLayout => {
  const layouts = useHudLayouts();
  const id = profile?.modern?.layoutId ?? DEFAULT_LAYOUT.id;
  return layouts.find((layout) => layout.id === id) ?? layoutById(id) ?? DEFAULT_LAYOUT;
};

export { useProfileLayout };
