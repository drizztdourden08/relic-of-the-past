/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const GAMEPLAY_BUNDLES = {
  save: { presets: [
    { id: 'on-quit', label: msg('settings-gameplay:preset.on-quit'), values: { autoSaveEnabled: false, saveOnQuit: true } },
    { id: 'five-minutes', label: msg('settings-gameplay:preset.five-minutes'), values: { autoSaveEnabled: true, autoSaveIntervalSeconds: 300, autoSaveMaxEntries: 5, saveOnQuit: true } },
    { id: 'one-minute', label: msg('settings-gameplay:preset.one-minute'), values: { autoSaveEnabled: true, autoSaveIntervalSeconds: 60, autoSaveMaxEntries: 15, saveOnQuit: true } },
  ] },
  messages: { presets: [
    { id: 'announce', label: msg('settings-gameplay:preset.announce'), values: { quietRupees: false, quietBombs: false, quietArrows: false } },
    { id: 'quiet', label: msg('settings-gameplay:preset.quiet'), values: { quietRupees: true, quietBombs: true, quietArrows: true } },
  ] },
  fluid: { presets: [
    { id: 'off', label: msg('settings-gameplay:preset.off'), values: { fluidWorld: false } },
    { id: 'outdoors', label: msg('settings-gameplay:preset.outdoors'), values: { fluidWorld: true, fluidLand: true, fluidDoors: false, fluidRooms: false, fluidStairs: false, fluidBird: false, fluidPlaces: false } },
    { id: 'all', label: msg('settings-gameplay:preset.all'), values: { fluidWorld: true, fluidLand: true, fluidDoors: true, fluidRooms: true, fluidStairs: true, fluidBird: true, fluidPlaces: true } },
  ] },
  dialog: { presets: [
    { id: 'normal', label: msg('settings-gameplay:preset.normal'), values: { dialogSpeed: 1, dialogHoldToAccelerate: true, dialogFillOnB: true, dialogTypewriter: true } },
    { id: 'fast', label: msg('settings-gameplay:preset.fast'), values: { dialogSpeed: 2, dialogHoldToAccelerate: true, dialogFillOnB: true, dialogTypewriter: true } },
    { id: 'instant', label: msg('settings-gameplay:preset.instant'), values: { dialogSpeed: 0, dialogHoldToAccelerate: true, dialogFillOnB: true, dialogTypewriter: true } },
  ] },
};

export { GAMEPLAY_BUNDLES };
