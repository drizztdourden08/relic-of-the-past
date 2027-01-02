/* @layer shared-run @kind constants */
const PLAY_CALLS: readonly string[] = [
  'WasmAnnounceMusic', 'WasmAnswerNewGame', 'WasmApKillLink', 'WasmDialogMarkStale', 'WasmGiveStartItem', 'WasmHostBirdChoose', 'WasmHostMenuClose', 'WasmHostMenuSave',
  'WasmHostMenuSaveAndQuit', 'WasmHostSetActiveItem', 'WasmHostSetGear', 'WasmHostSetSharedSlot', 'WasmLoadExtraGlyphs', 'WasmLoadLetterBank',
  'WasmLoadSessionDialogue', 'WasmRestoreDialogHookState', 'WasmRestoreMusic', 'WasmRunClockResync', 'WasmSaveState', 'WasmSetApReceivedIndex',
  'WasmSetApRoomHash', 'WasmSetApTakenAhead', 'WasmSetDialogHighlightColors', 'WasmSetExtendedAspect', 'WasmSetHideSpaceBeyondWalls',
  'WasmSetLanguageScreenTable', 'WasmSetLanguageTilemapFont', 'WasmSetNextReceiptMessage', 'WasmSetOtherPlayer', 'WasmSetOtherPlayerSheet',
  'WasmSetPpuRenderFlags', 'WasmSetSoundClaim', 'WasmSetTellerByte', 'WasmSetTrapLook', 'WasmSetUIOverlayMode', 'WasmTellerEnds', 'WasmTellerReads',
  'WasmTellerSays', 'WasmTellerTakes', 'writeFile',
  'WasmSetJapaneseLayoutTable',
];

export { PLAY_CALLS };
