/* @layer renderer-appshell @kind types */
interface StartupLaunchDeps {
  activeProfile: Profile | null;
  loadProfileForGame: (profile: Profile) => Promise<void>;
}

export type { StartupLaunchDeps };
