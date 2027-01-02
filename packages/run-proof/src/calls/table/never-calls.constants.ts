/* @layer shared-run @kind constants */
const NEVER_CALLS: readonly string[] = [
  'WasmCheat',
  'WasmApplySharedProgress', 'WasmBuildOverworldAttrGrid', 'WasmBuildRoomAttrGrid', 'WasmCheatGiveItem', 'WasmCheatKillAllEnemies',
  'WasmCheatMarkSubstitutionTaken', 'WasmCheatRefillMagic', 'WasmCheatSetArrows', 'WasmCheatSetBombs', 'WasmCheatSetBottle',
  'WasmCheatSetCapacityRung', 'WasmCheatSetDamageMultiplier', 'WasmCheatSetDungeonItem', 'WasmCheatSetExtraArmorPct', 'WasmCheatSetHealth',
  'WasmCheatSetIgnoreCollision', 'WasmCheatSetIlluminateDarkRooms', 'WasmCheatSetInventorySlot', 'WasmCheatSetMagic', 'WasmCheatSetMaxArrows',
  'WasmCheatSetMaxBombs', 'WasmCheatSetMaxHealth', 'WasmCheatSetMaxWallet', 'WasmCheatSetRupees', 'WasmCheatSetSmallKeys', 'WasmCheatStartTrace',
  'WasmCheatTriggerCheck', 'WasmCheatUnblockLink', 'WasmDebugEnterGbaPalace', 'WasmDebugShiftOverworld', 'WasmDevCheckPosition', 'WasmDevDumpFrame',
  'WasmDevDumpFrameHeight', 'WasmDevDumpFrameWidth', 'WasmDevEntranceForRoom', 'WasmDevEntranceRoom', 'WasmDevFindSprite', 'WasmDevFrontOfChest',
  'WasmDevFrontOfSprite', 'WasmDevHideSpaceFill', 'WasmDevHitDamage', 'WasmDevLiveOverworldAttrGrid', 'WasmDevMemBuffer', 'WasmDevMemRead',
  'WasmDevMemReadRange', 'WasmDevMemWrite', 'WasmDevMemWriteRange', 'WasmDevPitRoom', 'WasmDevPlaceLink', 'WasmDevPlayState', 'WasmDevPpuLayers',
  'WasmDevPpuVram', 'WasmDevRefreshHud', 'WasmDevRoomSecrets', 'WasmDevRunFrame', 'WasmDevSetExtendY', 'WasmDevSetHudHideMasks',
  'WasmDevSetTallBudget', 'WasmDevSetWideBudget', 'WasmDevTeleportOverworld', 'WasmDevTeleportResult', 'WasmDevTeleportRoom', 'WasmDevTeleportWait',
  'WasmDevWalkField', 'WasmDevWalkGrid', 'WasmDevWatchSpriteDraws', 'WasmDevWhirlpoolScreen', 'WasmInitHeadless', 'WasmLoadSram', 'WasmLoadState',
  'WasmReset', 'WasmSaveStudioEnterFile', 'WasmSimCloseDoor', 'WasmSimFollowerAttach', 'WasmSimFollowerRescue', 'WasmSimKillDrop',
  'WasmSimMarkMapIcons', 'WasmSimOpenCellLock', 'WasmSimPushMantle', 'WasmSimUnlockDoor', 'WasmStepFrames', 'WasmTriggerCheck',
  'WasmTriggerNpcCheck', 'WasmTriggerNpcCheckAssigned', 'WasmTriggerOverworldCheck',
  'WasmFluidBelowShift', 'WasmFluidClimb', 'WasmFluidClimbSize', 'WasmFluidCloseBorder', 'WasmFluidCover', 'WasmFluidFrame', 'WasmFluidGroundBuffer', 'WasmFluidHiddenFrames', 'WasmFluidInfo', 'WasmFluidLightBegin',
  'WasmFluidLightPlace', 'WasmFluidLightPlane', 'WasmFluidLightRoom', 'WasmFluidMemoryEnd', 'WasmFluidOwnFigures', 'WasmFluidParts', 'WasmFluidSleepBudget',
  'WasmFluidSleepFrame', 'WasmFluidSleepGround', 'WasmFluidSleepHere', 'WasmFluidRoomBelow', 'WasmFluidSleepBelow', 'WasmFluidSleepInArea', 'WasmFluidSleepInRoom', 'WasmFluidSleepPart', 'WasmFluidSides', 'WasmFluidSleepUnder', 'WasmFluidUncover', 'WasmFluidUncovered', 'WasmFluidCoverShares', 'WasmFluidCoverBright', 'WasmFluidUnder', 'WasmFluidUnderReady',
  'WasmFluidWayBuffer', 'WasmFluidGrowView', 'WasmFluidLandDrawn', 'WasmFluidPlaceDrawn', 'WasmFluidGoalDrawn', 'WasmFluidLandingDrawn', 'WasmFluidLandingWaits',
];

export { NEVER_CALLS };
