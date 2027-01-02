/* @layer shared-types @kind types */
interface GeneralSettings {
  autoSaveEnabled: boolean;
  autoSaveIntervalSeconds: number;
  autoSaveMaxEntries: number;
  saveOnQuit: boolean;
  performanceLogging: boolean;
  displayPerfInTitle: boolean;
  vsync: boolean;
  turboEnabled: boolean;
  turboSpeed: number;
  pauseWhenAway: boolean;
  notifyCheckFound: boolean;
  notifyPackReview: boolean;
  runTimerEnabled: boolean;
  runSaveStatesAllowed: boolean;
  runLoadPenaltySeconds: number;
  runTurboAllowed: boolean;
  runCheatsAllowed: boolean;
}

export type { GeneralSettings };
