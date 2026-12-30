/* @layer renderer-components @kind logic */
import { experimentalFeaturesEnabled, hostDrawnHud, hudStylesOpen, tallHud } from '@rotp/features';
import { withAspectCascade } from '@app/settings-controls/display/with-aspect-cascade';
import type { AppSettings } from '@app/settings.type';

const withHostDrawnOverlay = (patch: Partial<AppSettings>, settings: AppSettings): Partial<AppSettings> => {
  if (patch.hudStyle !== undefined)
    return hostDrawnHud(patch.hudStyle) ? { ...patch, hudMode: 'enhanced', hudEnhancedParts: ['main', 'pause'] } : patch;
  const backToOriginal = patch.hudMode === 'original' && hostDrawnHud(settings.hudStyle);
  return backToOriginal ? { ...patch, hudStyle: 'vanilla' } : patch;
};

const withChosenStyle = (patch: Partial<AppSettings>, settings: AppSettings): Partial<AppSettings> => {
  const isChoice = patch.hudStyle !== undefined || patch.hudMode === 'original';
  return isChoice && settings.hudStyleWaits ? { hudStyleWaits: false, ...patch } : patch;
};

const withTallHud = (patch: Partial<AppSettings>, settings: AppSettings): Partial<AppSettings> => ({ ...patch, ...tallHud({ ...settings, ...patch }) });

const withoutHudStyles = ({ hudStyle, hudStyleWaits }: AppSettings): Partial<AppSettings> => ({
  ...(hudStyle === 'modern' ? { hudStyle: 'vanilla' } : {}),
  ...(hudStyleWaits ? { hudStyleWaits: false } : {}),
});

const withoutExperiments = (patch: Partial<AppSettings>, settings: AppSettings): Partial<AppSettings> => {
  const next = { ...settings, ...patch };
  if (experimentalFeaturesEnabled(next)) return patch;
  return {
    ...patch,
    ...(next.experimentalFeaturesEnabled ? { experimentalFeaturesEnabled: false } : {}),
    ...(hudStylesOpen(next) ? {} : withoutHudStyles(next)),
    ...(next.extraDungeon ? { extraDungeon: false } : {}),
  };
};

const cascadeSettingsPatch = (patch: Partial<AppSettings>, settings: AppSettings): Partial<AppSettings> => {
  const gated = withoutExperiments(withChosenStyle(patch, settings), settings);
  return withAspectCascade(withTallHud(withHostDrawnOverlay(gated, settings), settings), settings);
};

export { cascadeSettingsPatch };
