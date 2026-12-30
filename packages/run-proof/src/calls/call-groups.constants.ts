/* @layer shared-run @kind constants */
import type { CallGroup } from './call-group.type';

const GROUP_OF_CALL: ReadonlyMap<string, CallGroup> = new Map<string, CallGroup>([
  ...['malloc', 'free'].map((name) => [name, 'memory'] as const),
  ...['WasmSetInput', 'WasmSetInputMode'].map((name) => [name, 'pad'] as const),
  ...[
    'WasmReplayRecord', 'WasmSaveSram', 'WasmStop', 'WasmSetPaused', 'WasmSetVsync', 'WasmSetTurboSpeed', 'WasmSetTurboHeld', 'WasmSetDisplayPerf',
    'WasmSetAppMasterVolume', 'WasmSetMusicVolume', 'WasmSetSfxVolume', 'WasmSetAmbientVolume', 'WasmRebuildPicture', 'WasmRenderSoundPreview',
  ].map((name) => [name, 'quiet'] as const),
  ...[
    'WasmCanReceiveItem', 'WasmDialogFontGeneration', 'WasmExtraGlyphTable', 'WasmForeignIconFirstId', 'WasmForeignItemId', 'WasmHostBirdAsked',
    'WasmHostGearOwned', 'WasmHostMenuIsHolding', 'WasmLetterBankSlots', 'WasmLetterBankTable', 'WasmMapLivePits', 'WasmMapMemory',
    'WasmMinigameItemsGiven', 'WasmPondThrowsTaken', 'WasmWishPondThrowsTaken', 'WasmReadSharedProgress', 'WasmReplayGet', 'WasmRenderBareFrame',
    'WasmRenderCleanFrame', 'WasmRenderPieceFrame', 'WasmSharedDoorTwin', 'WasmSoundPreviewBank', 'WasmSoundPreviewBuffer', 'WasmSoundPreviewRate',
    'WasmSoundPreviewReady', 'WasmStreamFrameInfo', 'WasmWorldMapFacts', 'WasmCheatCapacityRung', 'WasmCheatCapacityRungCap',
  ].map((name) => [name, 'read'] as const),
  ...[
    'WasmLoadState', 'WasmLoadSram', 'WasmStepFrames', 'WasmReset', 'WasmSaveStudioEnterFile', 'WasmApplySharedProgress', 'WasmBuildRoomAttrGrid',
    'WasmBuildOverworldAttrGrid', 'WasmInitHeadless', 'WasmDebugShiftOverworld', 'WasmDebugEnterGbaPalace',
  ].map((name) => [name, 'never'] as const),
  ...['WasmGrantItemWithReceipt', 'WasmGrantQuietReceipt', 'WasmGrantCapacityUpgrade'].map((name) => [name, 'grant'] as const),
]);

const SETUP_NAME = /^Wasm(?:Set(?:Gate|Host|Features|OriginalQuirks|OpenWorld|Progressive|Capacity|Pond|WishPond|Minigame|Maze|Grove|Seller|Retro|Shop|Chest|Npc|Drop|Standing|Wallet|Medallion|Archery|Bat|Dig|Flute|Flying|Room|Sprite|Extra|Palace|DialogPacing|Bush|DeluxeEntrances|OpenStart|StartRupees|PlayTogether|RunClock)|Clear|Apply|Arm|Add|Start)/;

const READ_NAME = /^Wasm(?:Get|Probe|Has|Is)[A-Z]/;

const NEVER_NAME = /^Wasm(?:Cheat|Dev|Sim|Trigger)[A-Z]/;

const UNLOGGED_GROUPS: ReadonlySet<CallGroup> = new Set<CallGroup>(['read', 'pad', 'quiet']);

const DEBUG_READ_NAME = /^WasmDebug(?:Get|Peek)/;

export { DEBUG_READ_NAME, GROUP_OF_CALL, NEVER_NAME, READ_NAME, SETUP_NAME, UNLOGGED_GROUPS };
