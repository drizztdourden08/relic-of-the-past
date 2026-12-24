/* @layer renderer-components @kind logic */
import { experimentalFeaturesEnabled, hostDrawnHud, tallHud } from '@rotp/features';
import { withAspectCascade } from '@app/settings-controls/display/with-aspect-cascade';
import type { AppSettings } from '@app/settings.type';

const withHostDrawnOverlay = (patch: Partial<AppSettings>, settings: AppSettings): Partial<AppSettings> => {
  if (patch.hudStyle !== undefined)
    return hostDrawnHud(patch.hudStyle) ? { ...patch, hudMode: 'enhanced', hudEnhancedParts: ['main', 'pause'] } : patch;
  const backToOriginal = patch.hudMode === 'original' && hostDrawnHud(settings.hudStyle);
  return backToOriginal ? { ...patch, hudStyle: 'vanilla' } : patch;
};

const withTallHud = (patch: Partial<AppSettings>, settings: AppSettings): Partial<AppSettings> => ({ ...patch, ...tallHud({ ...settings, ...patch }) });

const transformSettingsPatch = (patch: Partial<AppSettings>, settings: AppSettings): Partial<AppSettings> => {
  const next = { ...settings, ...patch };
  const gated = { ...patch };
  if (!experimentalFeaturesEnabled(next)) {
    if (next.experimentalFeaturesEnabled) gated.experimentalFeaturesEnabled = false;
    if (next.hudStyle === 'modern') gated.hudStyle = 'vanilla';
    if (next.extraDungeon) gated.extraDungeon = false;
  }
  return withAspectCascade(withTallHud(withHostDrawnOverlay(gated, settings), settings), settings);
};

export { transformSettingsPatch };
