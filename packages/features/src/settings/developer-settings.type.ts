/* @layer shared-types @kind types */
interface DeveloperSettings {
  developerToolsEnabled: boolean;
  experimentalFeaturesEnabled: boolean;
  inRace: boolean;
  devNavigationData: boolean;
  allowDebugLogging: boolean;
  trackerEnabled: boolean;
}

export type { DeveloperSettings };
