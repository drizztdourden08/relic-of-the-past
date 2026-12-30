/* @layer renderer-hud @kind hook */
import { hostsFileSelect } from '@rotp/features';
import type { HudLayout } from '@rotp/hud';
import { filesLayoutOf } from '@app/file-select';
import { useFileSelectStore } from '@app/stores/file-select-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';

const useFilesLayout = (): HudLayout | null => {
  const look = useFileSelectStore((s) => s.look);
  const layout = useHudLayoutStore((s) => s.layout);
  const hudMode = useHudSettingsStore((s) => s.mode);
  const hudStyle = useHudSettingsStore((s) => s.style);
  return hostsFileSelect({ fileSelectLook: look, hudMode, hudStyle }) ? filesLayoutOf(look, layout) : null;
};

export { useFilesLayout };
