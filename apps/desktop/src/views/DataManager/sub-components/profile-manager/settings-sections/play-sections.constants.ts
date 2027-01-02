/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { DEFAULT_TURBO_SPEED, formatTurboSpeed } from '@rotp/game-core';
import { formatDialogSpeed } from '@app/settings-controls/gameplay/format-dialog-speed';
import { formatFlyingTileDesigns } from '@app/settings-controls/gameplay/format-flying-tile-designs';
import { formatFlyingTilesMode } from '@app/settings-controls/gameplay/format-flying-tiles-mode';
import { formatWalkSpeed } from '@app/settings-controls/gameplay/format-walk-speed';
import { formatSwordTiers } from '@app/settings-controls/gba/format-sword-tiers';
import { capitalizeSetting } from './capitalize-setting';
import type { SettingsSection } from './settings-sections.type';

const GENERAL_SECTION: SettingsSection = {
  title: msg('data-manager:settings-sections.title.general'),
  keys: [
    { key: 'displayPerfInTitle', label: msg('data-manager:settings-sections.label.display-perf-in-title') },
    { key: 'vsync', label: msg('data-manager:settings-sections.label.vsync') },
    { key: 'turboEnabled', label: msg('data-manager:settings-sections.label.turbo-enabled') },
    { key: 'turboSpeed', label: msg('data-manager:settings-sections.label.turbo-speed'), format: (v) => formatTurboSpeed(Number(v ?? DEFAULT_TURBO_SPEED)) },
  ],
};

const SAVING_SECTION: SettingsSection = {
  title: msg('data-manager:settings-sections.title.saving'),
  keys: [
    { key: 'autoSaveEnabled', label: msg('data-manager:settings-sections.label.auto-save-enabled') },
    { key: 'autoSaveIntervalSeconds', label: msg('data-manager:settings-sections.label.auto-save-interval-seconds'), format: (v, t) => (v == null ? t('data-manager:settings-sections.value.default') : `${v} s`) },
    { key: 'autoSaveMaxEntries', label: msg('data-manager:settings-sections.label.auto-save-max-entries') },
    { key: 'saveOnQuit', label: msg('data-manager:settings-sections.label.save-on-quit') },
    { key: 'enhancedSaveSlotShortcut', label: msg('data-manager:settings-sections.label.enhanced-save-slot-shortcut') },
    { key: 'saveHoldDuration', label: msg('data-manager:settings-sections.label.save-hold-duration'), format: (v, t) => (v == null ? t('data-manager:settings-sections.value.default') : `${v} ms`) },
    { key: 'prefillFileName', label: msg('data-manager:settings-sections.label.prefill-file-name') },
  ],
};

const GAMEPLAY_SECTION: SettingsSection = {
  title: msg('data-manager:settings-sections.title.gameplay'),
  keys: [
    { key: 'walkSpeed', label: msg('data-manager:settings-sections.label.walk-speed'), format: (v) => formatWalkSpeed(Number(v ?? 1)) },
    { key: 'turnWhileDashing', label: msg('data-manager:settings-sections.label.turn-while-dashing') },
    { key: 'itemSwitchLR', label: msg('data-manager:settings-sections.label.item-switch-lr') },
    { key: 'itemSwitchLRLimit', label: msg('data-manager:settings-sections.label.item-switch-lr-limit') },
    { key: 'allowDiving', label: msg('data-manager:settings-sections.label.allow-diving') },
    { key: 'mirrorToDarkworld', label: msg('data-manager:settings-sections.label.mirror-to-darkworld') },
    { key: 'collectItemsWithSword', label: msg('data-manager:settings-sections.label.collect-items-with-sword') },
    { key: 'breakPotsWithSword', label: msg('data-manager:settings-sections.label.break-pots-with-sword'), format: formatSwordTiers },
    { key: 'wallmastersStayDefeated', label: msg('data-manager:settings-sections.label.wallmasters-stay-defeated') },
    { key: 'statuesAnyWay', label: msg('data-manager:settings-sections.label.statues-any-way') },
    { key: 'groveGames',label: msg('data-manager:settings-sections.label.grove-games') },
    { key: 'flyingTilesMode', label: msg('data-manager:settings-sections.label.flying-tiles-mode'), format: formatFlyingTilesMode },
    { key: 'flyingTileDesign', label: msg('data-manager:settings-sections.label.flying-tile-design'), format: formatFlyingTileDesigns },
    { key: 'flyingTileSet', label: msg('data-manager:settings-sections.label.flying-tile-set'), format: formatFlyingTileDesigns },
    { key: 'disableLowHealthBeep', label: msg('data-manager:settings-sections.label.disable-low-health-beep') },
    { key: 'skipIntroOnKeypress', label: msg('data-manager:settings-sections.label.skip-intro-on-keypress') },
    { key: 'showMaxItemsInYellow', label: msg('data-manager:settings-sections.label.show-max-items-in-yellow') },
    { key: 'moreActiveBombs', label: msg('data-manager:settings-sections.label.more-active-bombs') },
    { key: 'carryMoreRupees', label: msg('data-manager:settings-sections.label.carry-more-rupees') },
    { key: 'archeryNeedsBow', label: msg('data-manager:settings-sections.label.archery-needs-bow') },
    { key: 'skullStatue', label: msg('data-manager:settings-sections.label.skull-statue') },
    { key: 'quarterMagic', label: msg('data-manager:settings-sections.label.quarter-magic') },
    { key: 'duckWingFrame', label: msg('data-manager:settings-sections.label.duck-wing-frame') },
    { key: 'bullyFriendSad', label: msg('data-manager:settings-sections.label.bully-friend-sad') },
    { key: 'soldierHelmets', label: msg('data-manager:settings-sections.label.soldier-helmets') },
    { key: 'cannonTroopers', label: msg('data-manager:settings-sections.label.cannon-troopers') },
    { key: 'largeHylianGlyphs', label: msg('data-manager:settings-sections.label.large-hylian-glyphs') },
    { key: 'wantedSignName', label: msg('data-manager:settings-sections.label.wanted-sign-name') },
    { key: 'originalEasternSymbol', label: msg('data-manager:settings-sections.label.original-eastern-symbol') },
    { key: 'japaneseBehaviour', label: msg('settings-gameplay:japanese-behaviour.label') },
    { key: 'jaDashItems', label: msg('settings-gameplay:ja-dash-items.label') },
    { key: 'jaSwimAnyone', label: msg('settings-gameplay:ja-swim-anyone.label') },
    { key: 'jaMirrorBlocks', label: msg('settings-gameplay:ja-mirror-blocks.label') },
    { key: 'jaSuperBunny', label: msg('settings-gameplay:ja-super-bunny.label') },
    { key: 'jaScreenEdges', label: msg('settings-gameplay:ja-screen-edges.label') },
    { key: 'jaFallTouch', label: msg('settings-gameplay:ja-fall-touch.label') },
    { key: 'jaBombRecoil', label: msg('settings-gameplay:ja-bomb-recoil.label') },
    { key: 'fluidWorld', label: msg('settings-gameplay:fluid-world.label') },
    { key: 'fluidLand', label: msg('settings-gameplay:fluid-land.label') },
    { key: 'fluidDoors', label: msg('settings-gameplay:fluid-doors.label') },
    { key: 'fluidRooms', label: msg('settings-gameplay:fluid-rooms.label') },
    { key: 'fluidStairs', label: msg('settings-gameplay:fluid-stairs.label') },
    { key: 'fluidBird', label: msg('settings-gameplay:fluid-bird.label') },
    { key: 'fluidPlaces', label: msg('settings-gameplay:fluid-places.label') },
    { key: 'miscBugFixes', label: msg('data-manager:settings-sections.label.misc-bug-fixes') },
    { key: 'gameChangingBugFixes', label: msg('data-manager:settings-sections.label.game-changing-bug-fixes') },
    { key: 'cancelBirdTravel', label: msg('data-manager:settings-sections.label.cancel-bird-travel') },
    { key: 'extraDungeon', label: msg('data-manager:settings-sections.label.extra-dungeon') },
    { key: 'vanillaSafe', label: msg('data-manager:settings-sections.label.vanilla-safe') },
    { key: 'cheatsEnabled', label: msg('data-manager:settings-sections.label.cheats-enabled') },
  ],
};

const DIALOG_SECTION: SettingsSection = {
  title: msg('data-manager:settings-sections.title.dialog'),
  keys: [
    { key: 'dialogSpeed', label: msg('data-manager:settings-sections.label.dialog-speed'), format: (v) => formatDialogSpeed(Number(v ?? 1)) },
    { key: 'dialogHoldToAccelerate', label: msg('data-manager:settings-sections.label.dialog-hold-to-accelerate') },
    { key: 'dialogHoldSpeed', label: msg('data-manager:settings-sections.label.dialog-hold-speed'), format: (v) => `${v ?? 2}x` },
    { key: 'dialogFillOnB', label: msg('data-manager:settings-sections.label.dialog-fill-on-b') },
    { key: 'dialogTypewriter', label: msg('data-manager:settings-sections.label.dialog-typewriter') },
    { key: 'autoSkipDialog', label: msg('data-manager:settings-sections.label.auto-skip-dialog') },
    { key: 'disableTelepathy', label: msg('data-manager:settings-sections.label.disable-telepathy') },
    { key: 'extendedLetters', label: msg('data-manager:settings-sections.label.extended-letters') },
    { key: 'namesInTrackers', label: msg('data-manager:settings-sections.label.names-in-trackers') },
    { key: 'dialogBox', label: msg('data-manager:settings-sections.label.dialog-box'), format: (v, t) => capitalizeSetting(v, 'original', t) },
    { key: 'dialogFont', label: msg('data-manager:settings-sections.label.dialog-font'), format: (v, t) => capitalizeSetting(v, 'original', t) },
    { key: 'dialogFontScale', label: msg('data-manager:settings-sections.label.dialog-font-scale'), format: (v) => `${v ?? 1}x` },
    { key: 'dialogButtonPrompts', label: msg('data-manager:settings-sections.label.dialog-button-prompts') },
  ],
};

export { DIALOG_SECTION, GAMEPLAY_SECTION, GENERAL_SECTION, SAVING_SECTION };
