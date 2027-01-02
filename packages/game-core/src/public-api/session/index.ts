/* @layer package @kind barrel */
export { restoreLostContext } from '../../canvas-context';
export { buildInBackground, buildRecordOf, buildStateOf, forgetBuilds, hasOpenBuilds, stepBuilds, stopWaiting } from '../../webgl/program-build';
export type { BuildRecord } from '../../webgl/program-build';
export { createPictureRecovery, pictureIsLost, watchPictureLoss, webglReady } from '../../picture-recovery';
export { captureGameFrameBlob, fulfillFrameCapture, setPictureLayers } from '../../capture-frame';
export { isCoreReady, whenCoreReady } from '../../core-ready';
export { bumpDataRevision, dataRevision, subscribeDataRevision } from '../../data-revision';
export { pollHapticState } from '../../haptic-polling';
export { hasCoreExport } from '../../has-core-export';
export { exposeDebugHandles } from '../../lifecycle/expose-debug-handles';
export { lifecycleState } from '../../lifecycle/lifecycle-state';
export type { AutoSaveConfig } from '../../lifecycle/lifecycle.type';
export { setAutoSaveConfig } from '../../lifecycle/set-auto-save-config';
export { setLinkSpriteData } from '../../lifecycle/set-link-sprite-data';
export { setLanguageScreens } from '../../lifecycle/set-language-screens';
export { pushPendingLanguageScreens } from '../../lifecycle/push-pending-language-screens';
export { setJapaneseLayout } from '../../lifecycle/set-japanese-layout';
export { setJapaneseGraphics } from '../../lifecycle/set-japanese-graphics';
export { pushPendingJapaneseGraphics } from '../../lifecycle/push-pending-japanese-graphics';
export { numArgs } from '../../num-args';
export { previewCoreState } from '../../preview-core/preview-core-state';
export { previewModuleNow } from '../../preview-core/preview-module-now';
export { readActiveDialogue } from '../../session-dialogue/active-dialogue';
export type { ActiveDialogue } from '../../session-dialogue/active-dialogue.type';
export { ARRIVAL_SLOTS, releaseSlot, takeSlot } from '../../session-dialogue/arrival-ring';
export { toDialogueText } from '../../session-dialogue/dialogue-text';
export { clearExtraGlyphs, sessionCharset } from '../../session-dialogue/extra-glyphs';
export { decodeLivePits, decodeMapMemory, wasmGetLivePits, wasmGetMapMemory, wasmGetMapMemoryBytes } from '../../bridge/maps';
export type { LivePits, MapMemory } from '../../bridge/maps';
export {
  answerNewGame, letterOfWord, lettersOfWords, nameEntry, nameOfWords, wasmFileSelectPoint, wasmFileSelectPointLetter, wasmFileSelectPress, wasmFileSelectRuns,
  wasmFileSelectShown, wasmGetFileSelect, wasmGetFileSelectPicture, wasmGetFileSelectRun, wasmGetNameGrid,
} from '../../bridge/file-select';
export type {
  FileSelectFrame, FileSelectPicture, FileSelectPictureKind, NameCell, NameCellKind, NameGrid, OfferPage,
  SaveFileView,
} from '../../bridge/file-select';
export { wasmGetHeroPose } from '../../bridge/hero-pose';
export type { HeroPoseKind, HeroPosePicture } from '../../bridge/hero-pose';
export { wasmGetPlayerPose, wasmSetOtherPlayer, wasmSetOtherPlayerSheet, wasmSetPlayTogether } from '../../bridge/play-together';
export { wasmApplySharedProgress, wasmReadSharedProgress, wasmSharedDoorTwin } from '../../bridge/shared-progress';
export { compressMarkedStrings } from '../../session-dialogue/highlight-bytes';
export { japaneseCharset } from '../../session-dialogue/japanese-charset';
export { coreTakesLetters, loadBakedLetters } from '../../session-dialogue/letter-bank';
export { baseChunksOf } from '../../session-dialogue/session-dialogue/base-chunks-of';
export { clearSessionDialogue } from '../../session-dialogue/session-dialogue/clear-session-dialogue';
export { encodeLines } from '../../session-dialogue/session-dialogue/encode-lines';
export { prepareLine } from '../../session-dialogue/session-dialogue/prepare-line';
export { releaseSessionReceiptMessage } from '../../session-dialogue/session-dialogue/release-session-receipt-message';
export { SESSION_FILE } from '../../session-dialogue/session-dialogue/session-dialogue.constants';
export { sessionPool } from '../../session-dialogue/session-dialogue/session-pool';
export { fitReceiptLine, wrapMessageText, wrapRows } from '../../session-dialogue/wrap-message';
export { sessionGateArmed, setSessionGate } from '../../session-gate-flags';
export { getActiveSession } from '../../session-tracker/get-active-session';
export { sessionTrackerState } from '../../session-tracker/session-tracker-state';
export type { PlaySession } from '../../session-types';
export { coreHold, getGameState, getModule, getProfileId, roomSectionSplitFrom, setInput, setModule, setProfileId, setSimulatorSupport, setState, subscribeGameState, wasmBuildOverworldAttrGrid, wasmBuildRoomAttrGrid, wasmBuildRoomDualLayerGrids, wasmGetAreaHeads, wasmGetChestLocations, wasmGetCombatTables, wasmGetDungeonMapPosition, wasmGetEntranceRooms, wasmGetEntranceSpawns, wasmGetExitScreenMap, wasmGetFallHoles, wasmFreeOriginalFrame, wasmGetFramesRun, wasmGetGameUIState, wasmGetHandheldWindow, wasmGetIndoorDualLayerGrids, wasmGetIndoorLayer0Grid, wasmGetIndoorUncleBlockers, wasmGetLinkLayer, wasmGetLiveSprites, wasmGetMenuState, wasmGetNavigationBlockers, wasmGetOverworldEntrances, wasmGetOverworldGuardSpawns, wasmGetOverworldSpriteSpawns, wasmGetOverworldVariant, wasmGetPlayerStateInfo, wasmGetProgressIndicator, wasmGetReceiveCount, wasmGetReceiveSite, wasmGetReplacementTileState, wasmGetRoomCellLocks, wasmGetRoomChests, wasmGetRoomCollisionType, wasmGetRoomDoorBoundaryTiles, wasmGetRoomDoorInfo, wasmGetRoomExitDoors, wasmGetRoomLayoutInfo, wasmGetRoomSpriteSpawns, wasmGetRoomStairInfo, wasmGetRoomStairInfoFor, wasmGetRoomTagsFor, wasmGetRoomTravelDestinations, wasmGetRoomTravelDestinationsFor, wasmGetRoomWalkBoundaries, wasmGetRoomWalkBoundariesFor, wasmGetSpriteCombat, wasmGetStaircaseType, wasmGetTitleFrame, wasmGetTitleHidden, wasmGetTitlePalette, wasmGetTitlePoly, wasmGetToggleFloorPositions, wasmGetViewportInfo, wasmOriginalFrame, wasmReadFlagSnapshot, wasmRebuildPicture, wasmRenderCleanFrame, wasmRenderPieceFrame, wasmSetExtendedAspect, wasmGetPaused, wasmGetPendingSteps, wasmSetPaused, wasmSetTitleHidden, wasmStepFrames, wasmStreamBareFrame, wasmStreamCleanFrame, wasmStreamFrame, wasmSimCloseDoor, wasmSimFollowerAttach, wasmSimFollowerRescue, wasmSimKillDrop, wasmSimMarkMapIcons, wasmSimOpenCellLock, wasmSimPushMantle, wasmSimUnlockDoor, wasmTriggerOverworldCheck } from '../../wasm-bridge';
export type { CombatTables, DoorBoundaryTile, DungeonMapPosition, FallHole, LiveSpriteInfo, OverworldVariantInfo, PictureWindow, PlayerStateInfo, RoomExitDoor, RoomLayoutInfo, RoomStairInfo, RoomWalkBoundary, SimChestRaw, SimDoorDirection, SimDoorRaw, SimFlagSnapshot, SimSpriteRaw, SpriteCombatInfo, StreamFrame, StreamPicture, ViewportInfo } from '../../wasm-bridge';
export { getCompiledModule } from '../../wasm-warmup/get-compiled-module';
export { loadGlueScript } from '../../wasm-warmup/load-glue-script';
export { warmupState } from '../../wasm-warmup/warmup-state';
export type { ByteProgress, WarmPhase, WarmReport } from '../../wasm-warmup/wasm-warmup.type';
export { isExtraDungeonAvailable, wasmGetRunFrames, wasmGetRunSlot, wasmGetRunSlotHash, wasmRunClockResync, wasmSetRunClock } from '../../wasm-bridge';
export { readWorldMap } from '../../world-map';
export type { WorldMapPicture, WorldMapSide } from '../../world-map';
export { createWorldMapPainter } from '../../world-map-painter';
export { createPlainWater, createWaterEffect } from '../../world-map-water';
export type { WaterEffect } from '../../world-map-water';
export {
  decodeWorldMapFacts, wasmGetWorldMapFacts, wasmHostBirdAsked, wasmHostBirdChoose, wasmHostBirdPoint, wasmHostBirdSetWanted, wasmMapSetSwordGoal,
} from '../../bridge/world-map';
export type { BirdLandings, OutdoorPlace, StoryMark, WorldMapFacts } from '../../bridge/world-map';
export { heroHeadPicture, readWorldSigns } from '../../world-map-signs';
export type { SignPicture, WorldSignName, WorldSigns } from '../../world-map-signs';
export type {
  WorldMapEffect, WorldMapEffectInput, WorldMapFrame, WorldMapPainter, WorldMapPainterOptions, WorldMapQuality, WorldMapSight,
} from '../../world-map-painter';
