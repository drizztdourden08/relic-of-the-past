/* @layer core-game-hooks @kind native */
// The options of the handheld version's differences, one byte each. The numbers are the slots of
// packages/features/src/gba/entries, and both sides hold every number of the list.
// A number never moves: replays and save states hold the bytes. A new option goes to the end.
#ifndef HANDHELD_SLOTS_H
#define HANDHELD_SLOTS_H

enum {
  // quest
  kHandheld_LumberjackRiddles = 0,
  kHandheld_SwordTechnique = 1,
  kHandheld_PalaceHeroesOnly = 2,
  kHandheld_LongRecord = 3,
  // places
  kHandheld_BeeShop = 4,
  kHandheld_MirrorShieldShop = 5,
  kHandheld_NinthLanding = 6,
  kHandheld_MimicCaveEyegores = 7,
  kHandheld_SparklingRocks = 8,
  kHandheld_BrokenBridge = 9,
  kHandheld_ClosedHiddenRoom = 10,
  // items
  kHandheld_BreakPotsWithSword = 11,
  kHandheld_SwordCutsSigns = 12,
  kHandheld_SpinCutsUnderLink = 13,
  kHandheld_ArrowsBreakPots = 14,
  kHandheld_FireRodBreaksPots = 15,
  kHandheld_RedBoomerangBreaksPots = 16,
  kHandheld_PowderBreaksPots = 17,
  kHandheld_FireRodBurnsBushes = 18,
  kHandheld_RedBoomerangCuts = 19,
  kHandheld_BoomerangCutsSigns = 20,
  kHandheld_HammerCutsBushes = 21,
  kHandheld_HammerBreaksRocks = 22,
  kHandheld_LampHurts = 23,
  kHandheld_NewItemFillsMagic = 24,
  kHandheld_ShovelAllWays = 25,
  kHandheld_KeepBothItems = 26,
  // world
  kHandheld_MoreIceMagic = 27,
  kHandheld_IcePuzzle = 28,
  kHandheld_MovedCreatures = 29,
  kHandheld_EasierDigging = 30,
  kHandheld_MoreFairies = 31,
  kHandheld_GraveJump = 32,
  kHandheld_DesertEnemies = 33,
  kHandheld_MinesNeedTouch = 34,
  kHandheld_TreesSpeakFirst = 35,
  kHandheld_BombsFloat = 36,
  kHandheld_ClosedBridge = 37,
  // enemies
  kHandheld_OutdoorLikeLikes = 38,
  kHandheld_WhiteHitFlash = 39,
  kHandheld_FlamesInLampOnly = 40,
  // picture
  kHandheld_HandheldView = 41,
  kHandheld_LighterColors = 42,
  kHandheld_HandheldItemColors = 43,
  kHandheld_PlainHands = 44,
  kHandheld_BunnyKeepsMail = 45,
  kHandheld_BigBombPulses = 46,
  kHandheld_FountainItemsBob = 47,
  kHandheld_NoBombDust = 48,
  kHandheld_LampConeStays = 49,
  kHandheld_SpearsInOpening = 50,
  kHandheld_NewWitchHelper = 51,
  kHandheld_EasternFloor = 52,
  kHandheld_TowerStairsWalk = 53,
  // menus
  kHandheld_LinkRunsInFileSelect = 54,
  kHandheld_HandheldTitle = 55,
  kHandheld_ChoiceScreen = 56,
  kHandheld_DungeonNames = 57,
  kHandheld_ItemBoxByHearts = 58,
  kHandheld_NoLifeWord = 59,
  kHandheld_TightMenu = 60,
  kHandheld_BracketCursor = 61,
  kHandheld_BottlesApart = 62,
  kHandheld_FewerButtons = 63,
  // text
  kHandheld_SecondCartridgeText = 64,
  kHandheld_PageTexts = 65,
  kHandheld_FasterEnding = 66,
  kHandheld_LivesUsedWord = 67,
  kHandheld_StoryAtStart = 68,
  // sound
  kHandheld_LinkVoice = 69,
  kHandheld_PoorerSound = 70,
  kHandheld_SaveMenuSound = 71,
  kHandheld_PitSound = 72,
  kHandheld_MireWaterSteps = 73,
  kHandheld_HarpOnce = 74,
  // saving
  kHandheld_StartFromSavedPlace = 75,
  kHandheld_SaveWhilePlaying = 76,
  kHandheld_QuitIsFree = 77,
  kHandheld_NewGameOffer = 78,
  kHandheld_SleepButtons = 79,
  // items, found later
  kHandheld_BuriedTreasure = 80,
  kHandheld_ShovelFinds = 81,
  kHandheld_BowBringsArrows = 82,
  kHandheld_Count = 83,
};

#endif  // HANDHELD_SLOTS_H
