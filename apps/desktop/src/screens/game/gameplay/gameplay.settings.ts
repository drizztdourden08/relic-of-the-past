/* @layer renderer-app @kind config */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta, SectionDef } from '@drizztdourden08/brock-react';
import { flyingTileDesignShown } from '@app/settings-controls/gameplay/flying-tile-design-shown';
import { flyingTileSetShown } from '@app/settings-controls/gameplay/flying-tile-set-shown';
import { itemSwitchOffered } from '@app/settings-controls/gameplay/item-switch-offered';
import { PATH_COLOUR_CHOICES, PATH_HIDDEN_CHOICES, PATH_LOOK_CHOICES } from '@app/settings-controls/gameplay/path-choices.constants';
import { TRACKER_LEVEL_CHOICES } from '@app/settings-controls/gameplay/tracker-choices.constants';
import { asCount, asMinutes, asPercent, asSeconds } from '@app/settings-controls/gameplay/setting-formats.constants';

const meta: ScreenMeta = { title: msg('data-manager:settings-sections.title.gameplay'), icon: 'gamepad-2', order: 1, keywords: ['gameplay', 'auto save', 'turbo', 'dialog', 'cheats', 'vanilla safe'] };

const runKeywords = 'run timer speedrun clock splits real time game time';

const sections: SectionDef[] = [
  { id: 'game-flow', title: msg('settings-gameplay:section.game-flow.title'), subsections: [
    {
      id: 'save-auto', bundle: { presets: [
      { id: 'on-quit', label: msg('settings-gameplay:preset.on-quit'), values: { autoSaveEnabled: false, saveOnQuit: true } },
      { id: 'five-minutes', label: msg('settings-gameplay:preset.five-minutes'), values: { autoSaveEnabled: true, autoSaveIntervalSeconds: 300, autoSaveMaxEntries: 5, saveOnQuit: true } },
      { id: 'one-minute', label: msg('settings-gameplay:preset.one-minute'), values: { autoSaveEnabled: true, autoSaveIntervalSeconds: 60, autoSaveMaxEntries: 15, saveOnQuit: true } },
    ] },
      title: msg('settings-gameplay:section.save-auto.title'),
      items: [
        { key: 'autoSaveEnabled', label: msg('settings-gameplay:auto-save-enabled.label'), description: msg('settings-gameplay:auto-save-enabled.description'), keywords: 'auto save timer interval automatic' },
        { key: 'autoSaveIntervalSeconds', label: msg('settings-gameplay:auto-save-interval-seconds.label'), description: msg('settings-gameplay:auto-save-interval-seconds.description'), hint: msg('settings-gameplay:auto-save-interval-seconds.hint'), keywords: 'auto save interval time frequency', control: { kind: 'range', min: 60, max: 1800, step: 60, format: asMinutes } },
        { key: 'autoSaveMaxEntries', label: msg('settings-gameplay:auto-save-max-entries.label'), description: msg('settings-gameplay:auto-save-max-entries.description'), keywords: 'auto save max limit entries prune', control: { kind: 'range', min: 1, max: 20, step: 1, format: asCount } },
        { key: 'saveOnQuit', label: msg('settings-gameplay:save-on-quit.label'), description: msg('settings-gameplay:save-on-quit.description'), keywords: 'save quit close exit auto' },
      ],
    },
    {
      id: 'save-shortcuts', bundle: {},
      title: msg('settings-gameplay:section.save-shortcuts.title'),
      items: [
        { key: 'enhancedSaveSlotShortcut', label: msg('settings-gameplay:enhanced-save-slot-shortcut.label'), description: msg('settings-gameplay:enhanced-save-slot-shortcut.description'), keywords: 'save state slot shortcut enhanced menu overlay' },
        { key: 'saveHoldDuration', label: msg('settings-gameplay:save-hold-duration.label'), description: msg('settings-gameplay:save-hold-duration.description'), hint: msg('settings-gameplay:save-hold-duration.hint'), keywords: 'save hold duration time seconds', control: { kind: 'range', min: 1, max: 5, step: 0.5, format: asSeconds } },
      ],
    },
    {
      id: 'turbo',
      title: msg('settings-gameplay:section.turbo.title'),
      items: [
        { key: 'turboEnabled', label: msg('settings-gameplay:turbo-enabled.label'), description: msg('settings-gameplay:turbo-enabled.description'), keywords: 'turbo fast forward speed up faster skip hold multiplier speedrun grind' },
        { key: 'turboSpeed', label: msg('settings-gameplay:turbo-speed.label'), description: msg('settings-gameplay:turbo-speed.description'), hint: msg('settings-gameplay:turbo-speed.hint'), keywords: 'turbo fast forward speed up faster skip hold multiplier speedrun grind' },
      ],
    },
  ] },
  { id: 'run-timer', bundle: {}, title: msg('settings-gameplay:section.run-timer.title'), items: [
    { key: 'runTimerEnabled', label: msg('settings-gameplay:run-timer-enabled.label'), description: msg('settings-gameplay:run-timer-enabled.description'), keywords: runKeywords },
    { key: 'runSaveStatesAllowed', label: msg('settings-gameplay:run-save-states-allowed.label'), description: msg('settings-gameplay:run-save-states-allowed.description'), keywords: `${runKeywords} save state load rule` },
    { key: 'runLoadPenaltySeconds', label: msg('settings-gameplay:run-load-penalty-seconds.label'), description: msg('settings-gameplay:run-load-penalty-seconds.description'), keywords: `${runKeywords} penalty load state seconds`, control: { kind: 'range', min: 0, max: 300, step: 5, format: asSeconds } },
    { key: 'runTurboAllowed', label: msg('settings-gameplay:run-turbo-allowed.label'), description: msg('settings-gameplay:run-turbo-allowed.description'), keywords: `${runKeywords} turbo rule` },
    { key: 'runCheatsAllowed', label: msg('settings-gameplay:run-cheats-allowed.label'), description: msg('settings-gameplay:run-cheats-allowed.description'), keywords: `${runKeywords} cheats rule` },
  ] },
  { id: 'received-items', bundle: { presets: [
      { id: 'announce', label: msg('settings-gameplay:preset.announce'), values: { quietRupees: false, quietBombs: false, quietArrows: false } },
      { id: 'quiet', label: msg('settings-gameplay:preset.quiet'), values: { quietRupees: true, quietBombs: true, quietArrows: true } },
    ] }, title: msg('settings-gameplay:section.received-items.title'), items: [
    { key: 'quietRupees', label: msg('settings-gameplay:quiet-rupees.label'), description: msg('settings-gameplay:quiet-rupees.description'), keywords: 'quiet rupees message received randomizer archipelago online hold up' },
    { key: 'quietBombs', label: msg('settings-gameplay:quiet-bombs.label'), description: msg('settings-gameplay:quiet-bombs.description'), keywords: 'quiet bombs message received randomizer archipelago online hold up' },
    { key: 'quietArrows', label: msg('settings-gameplay:quiet-arrows.label'), description: msg('settings-gameplay:quiet-arrows.description'), keywords: 'quiet arrows message received randomizer archipelago online hold up' },
  ] },
  { id: 'path', bundle: {}, title: msg('path:section.title'), items: [
    { key: 'pathOnClick', label: msg('path:on-click.label'), description: msg('path:on-click.description'), keywords: 'path way route guide light ribbon click tracker check' },
    { key: 'pathLook', label: msg('path:look.label'), description: msg('path:look.description'), keywords: 'path way route guide light ribbon pixels soft look', control: { kind: 'choice', options: PATH_LOOK_CHOICES } },
    { key: 'pathColour', label: msg('path:colour.label'), description: msg('path:colour.description'), keywords: 'path way route ribbon colour color gold green blue violet', control: { kind: 'choice', options: PATH_COLOUR_CHOICES } },
    { key: 'pathStrength', label: msg('path:strength.label'), description: msg('path:strength.description'), keywords: 'path way route ribbon strength bright faint', control: { kind: 'range', min: 30, max: 130, step: 10, format: asPercent } },
    { key: 'pathMoves', label: msg('path:moves.label'), description: msg('path:moves.description'), keywords: 'path way route ribbon moving still motion animation' },
    { key: 'pathHidden', label: msg('path:hidden.label'), description: msg('path:hidden.description'), keywords: 'path way route ribbon hidden secret bomb wall rock', control: { kind: 'choice', options: PATH_HIDDEN_CHOICES } },
    { key: 'pathScreens', label: msg('path:screens.label'), description: msg('path:screens.description'), keywords: 'path way route screens count distance' },
  ] },
  { id: 'tracker', bundle: {}, title: msg('settings-gameplay:section.tracker.title'), items: [
    { key: 'trackerEnabled', label: msg('settings-gameplay:tracker-enabled.label'), description: msg('settings-gameplay:tracker-enabled.description'), keywords: 'tracker checks inventory save flags poll widget' },
    { key: 'trackerHides', label: msg('settings-gameplay:tracker-hides.label'), description: msg('settings-gameplay:tracker-hides.description'), keywords: 'tracker checks hide undiscovered items spoiler hints revealed randomizer' },
    { key: 'trackerHidesTo', label: msg('settings-gameplay:tracker-hides-to.label'), description: msg('settings-gameplay:tracker-hides-to.description'), keywords: 'tracker checks level names kinds places counts', control: { kind: 'choice', options: TRACKER_LEVEL_CHOICES } },
  ] },
  {
    id: 'movement', bundle: {},
    title: msg('settings-gameplay:section.movement.title'),
    items: [
      { key: 'quickFloorSwitches', label: msg('settings-gameplay:floor-switches.label'), description: msg('settings-gameplay:floor-switches.description'), keywords: 'pressure plate floor switch movement pause shake shutters doors' },
      { key: 'walkSpeed', label: msg('settings-gameplay:walk-speed.label'), description: msg('settings-gameplay:walk-speed.description'), keywords: 'walk walking speed fast faster movement run 1.5x 2x' },
      { key: 'turnWhileDashing', label: msg('settings-gameplay:turn-while-dashing.label'), description: msg('settings-gameplay:turn-while-dashing.description'), keywords: 'dash turn pegasus boots direction' },
      { key: 'mirrorToDarkworld', label: msg('settings-gameplay:mirror-to-darkworld.label'), description: msg('settings-gameplay:mirror-to-darkworld.description'), keywords: 'mirror warp dark world light world' },
      { key: 'cancelBirdTravel', label: msg('settings-gameplay:cancel-bird-travel.label'), description: msg('settings-gameplay:cancel-bird-travel.description'), keywords: 'bird duck cancel fly' },
      { key: 'allowDiving', label: msg('settings-gameplay:allow-diving.label'), description: msg('settings-gameplay:allow-diving.description'), keywords: 'dive diving swim underwater flippers b button dodge' },
    ],
  },
  { id: 'fluid-world', bundle: { presets: [
      { id: 'off', label: msg('settings-gameplay:preset.off'), values: { fluidWorld: false } },
      { id: 'outdoors', label: msg('settings-gameplay:preset.outdoors'), values: { fluidWorld: true, fluidLand: true, fluidDoors: false, fluidRooms: false, fluidStairs: false, fluidBird: false, fluidPlaces: false } },
      { id: 'all', label: msg('settings-gameplay:preset.all'), values: { fluidWorld: true, fluidLand: true, fluidDoors: true, fluidRooms: true, fluidStairs: true, fluidBird: true, fluidPlaces: true } },
    ] }, title: msg('settings-gameplay:fluid-world.label'), items: [
    { key: 'fluidWorld', label: msg('settings-gameplay:fluid-world.label'), description: msg('settings-gameplay:fluid-world.description'), keywords: 'fluid world without transitions loading borders screens fade smooth' },
    { key: 'fluidLand', label: msg('settings-gameplay:fluid-land.label'), description: msg('settings-gameplay:fluid-land.description'), keywords: 'area border land overworld scroll screen' },
    { key: 'fluidDoors', label: msg('settings-gameplay:fluid-doors.label'), description: msg('settings-gameplay:fluid-doors.description'), keywords: 'door doors house enter inside fade' },
    { key: 'fluidRooms', label: msg('settings-gameplay:fluid-rooms.label'), description: msg('settings-gameplay:fluid-rooms.description'), keywords: 'room rooms door see through sight palace dungeon cave' },
    { key: 'fluidStairs', label: msg('settings-gameplay:fluid-stairs.label'), description: msg('settings-gameplay:fluid-stairs.description'), keywords: 'stairs hole pit fall floor below palace' },
    { key: 'fluidBird', label: msg('settings-gameplay:fluid-bird.label'), description: msg('settings-gameplay:fluid-bird.description'), keywords: 'bird duck flute fly travel land' },
    { key: 'fluidPlaces', label: msg('settings-gameplay:fluid-places.label'), description: msg('settings-gameplay:fluid-places.description'), keywords: 'whirlpool mist woods mirror river zora grove warp tile' },
  ] },
  {
    id: 'combat', bundle: {},
    title: msg('settings-gameplay:section.combat.title'),
    items: [
      { key: 'collectItemsWithSword', label: msg('settings-gameplay:collect-items-with-sword.label'), description: msg('settings-gameplay:collect-items-with-sword.description'), keywords: 'sword collect slash hearts items' },
      { key: 'breakPotsWithSword', label: msg('settings-gameplay:break-pots-with-sword.label'), description: msg('settings-gameplay:break-pots-with-sword.description'), keywords: 'pots sword break level tier fighter master tempered golden' },
      { key: 'gbaRules.arrowsBreakPots', label: msg('gba:arrowsBreakPots.label'), description: msg('gba:arrowsBreakPots.description'), keywords: 'arrow arrows bow silver pots break gba' },
      { key: 'gbaRules.fireRodBreaksPots', label: msg('gba:fireRodBreaksPots.label'), description: msg('gba:fireRodBreaksPots.description'), keywords: 'fire rod pots break golden sword gba' },
      { key: 'gbaRules.redBoomerangBreaksPots', label: msg('gba:redBoomerangBreaksPots.label'), description: msg('gba:redBoomerangBreaksPots.description'), keywords: 'red boomerang magical pots break golden sword gba' },
      { key: 'moreActiveBombs', label: msg('settings-gameplay:more-active-bombs.label'), description: msg('settings-gameplay:more-active-bombs.description'), keywords: 'bombs active limit' },
      { key: 'wallmastersStayDefeated', label: msg('settings-gameplay:wallmasters-stay-defeated.label'), description: msg('settings-gameplay:wallmasters-stay-defeated.description'), keywords: 'wallmaster wall master hand ceiling respawn defeated kill dungeon' },
      { key: 'flyingTilesMode', label: msg('settings-gameplay:flying-tiles-mode.label'), description: msg('settings-gameplay:flying-tiles-mode.description'), keywords: 'flying tiles floor tile design pattern shape vanilla one set random room trap' },
      { key: 'flyingTileDesign', label: msg('settings-gameplay:flying-tile-design.label'), description: msg('settings-gameplay:flying-tile-design.description'), keywords: 'flying tiles design triforce shield cucco majora', visible: flyingTileDesignShown },
      { key: 'flyingTileSet', label: msg('settings-gameplay:flying-tile-set.label'), description: msg('settings-gameplay:flying-tile-set.description'), keywords: 'flying tiles designs set random all none list', visible: flyingTileSetShown },
    ],
  },
  { id: 'extra-games', title: msg('settings-gameplay:section.extra-games.title'), items: [
    { key: 'groveGames', label: msg('settings-gameplay:grove-games.label'), description: msg('settings-gameplay:grove-games.description'), keywords: 'grove games minigame ball pots flute boy father bully friend rupees new' },
  ] },
  {
    id: 'dialog',
    title: msg('settings-gameplay:section.dialog.title'),
    subsections: [
      {
        id: 'dialog-pacing', bundle: { presets: [
      { id: 'normal', label: msg('settings-gameplay:preset.normal'), values: { dialogSpeed: 1, dialogHoldToAccelerate: true, dialogFillOnB: true, dialogTypewriter: true } },
      { id: 'fast', label: msg('settings-gameplay:preset.fast'), values: { dialogSpeed: 2, dialogHoldToAccelerate: true, dialogFillOnB: true, dialogTypewriter: true } },
      { id: 'instant', label: msg('settings-gameplay:preset.instant'), values: { dialogSpeed: 0, dialogHoldToAccelerate: true, dialogFillOnB: true, dialogTypewriter: true } },
    ] },
        title: msg('settings-gameplay:section.dialog-pacing.title'),
        items: [
          { key: 'dialogSpeed', label: msg('settings-gameplay:dialog-speed.label'), description: msg('settings-gameplay:dialog-speed.description'), keywords: 'dialog text speed fast slow instant pacing multiplier' },
          { key: 'dialogHoldToAccelerate', label: msg('settings-gameplay:dialog-hold-to-accelerate.label'), description: msg('settings-gameplay:dialog-hold-to-accelerate.description'), keywords: 'dialog hold a accelerate fast forward speed button' },
          { key: 'dialogFillOnB', label: msg('settings-gameplay:dialog-fill-on-b.label'), description: msg('settings-gameplay:dialog-fill-on-b.description'), keywords: 'dialog b complete fill box skip typing advance' },
          { key: 'dialogTypewriter', label: msg('settings-gameplay:dialog-typewriter.label'), description: msg('settings-gameplay:dialog-typewriter.description'), keywords: 'dialog typewriter letter glyph typing rate slow text speed' },
        ],
      },
      {
        id: 'dialog-skipping', bundle: {},
        title: msg('settings-gameplay:section.dialog-skipping.title'),
        items: [
          { key: 'autoSkipDialog', label: msg('settings-gameplay:auto-skip-dialog.label'), description: msg('settings-gameplay:auto-skip-dialog.description'), keywords: 'dialog text skip fast auto advance message box speed instant' },
          { key: 'disableTelepathy', label: msg('settings-gameplay:disable-telepathy.label'), description: msg('settings-gameplay:disable-telepathy.description'), keywords: 'princess telepathy rain message annoying skip' },
        ],
      },
      {
        id: 'dialog-letters', bundle: {},
        title: msg('settings-gameplay:section.dialog-letters.title'),
        items: [
          { key: 'extendedLetters', label: msg('settings-gameplay:extended-letters.label'), description: msg('settings-gameplay:extended-letters.description'), keywords: 'dialog accent accented letters latin translation language name font diacritic' },
          { key: 'namesInTrackers', label: msg('settings-gameplay:names-in-trackers.label'), description: msg('settings-gameplay:names-in-trackers.description'), keywords: 'names pack rename tracker notification item place check language variable' },
        ],
      },
    ],
  },
  {
    id: 'qol', bundle: {},
    title: msg('settings-gameplay:section.qol.title'),
    items: [
      { key: 'disableLowHealthBeep', label: msg('settings-gameplay:disable-low-health-beep.label'), description: msg('settings-gameplay:disable-low-health-beep.description'), keywords: 'beep heart health warning annoying' },
      { key: 'skipIntroOnKeypress', label: msg('settings-gameplay:skip-intro-on-keypress.label'), description: msg('settings-gameplay:skip-intro-on-keypress.description'), keywords: 'intro skip key press' },
      { key: 'showMaxItemsInYellow', label: msg('settings-gameplay:show-max-items-in-yellow.label'), description: msg('settings-gameplay:show-max-items-in-yellow.description'), keywords: 'max yellow rupees bombs arrows' },
      { key: 'carryMoreRupees', label: msg('settings-gameplay:carry-more-rupees.label'), description: msg('settings-gameplay:carry-more-rupees.description'), keywords: 'rupees wallet money' },
      { key: 'archeryNeedsBow', label: msg('settings-gameplay:archery-needs-bow.label'), description: msg('settings-gameplay:archery-needs-bow.description'), keywords: 'archery shooting gallery target bow arrow minigame game refund fee rupees' },
      { key: 'mapOnSelect', label: msg('settings-gameplay:map-on-select.label'), description: msg('settings-gameplay:map-on-select.description'), keywords: 'map select button shortcut' },
      { key: 'itemSwitchLR', label: msg('settings-gameplay:item-switch-lr.label'), description: msg('settings-gameplay:item-switch-lr.description'), keywords: 'item switch cycle shoulder buttons l r previous next quick swap', visible: itemSwitchOffered },
      { key: 'itemSwitchLRLimit', label: msg('settings-gameplay:item-switch-lr-limit.label'), description: msg('settings-gameplay:item-switch-lr-limit.description'), keywords: 'item switch limit first four 4 l r cycle', visible: itemSwitchOffered },
    ],
  },
  {
    id: 'cut-content', bundle: {},
    title: msg('settings-gameplay:section.cut-content.title'),
    items: [
      { key: 'skullStatue', label: msg('settings-gameplay:skull-statue.label'), description: msg('settings-gameplay:skull-statue.description'), keywords: 'skull statue skull woods unused cut content decoration' },
      { key: 'quarterMagic', label: msg('settings-gameplay:quarter-magic.label'), description: msg('settings-gameplay:quarter-magic.description'), keywords: 'quarter magic pyramid fairy pond powder fortune teller half consumption unused cut content' },
      { key: 'duckWingFrame', label: msg('settings-gameplay:duck-wing-frame.label'), description: msg('settings-gameplay:duck-wing-frame.description'), keywords: 'duck bird flute wing frame flap animation unused cut content' },
      { key: 'bullyFriendSad', label: msg('settings-gameplay:bully-friend-sad.label'), description: msg('settings-gameplay:bully-friend-sad.description'), keywords: 'bully friend pink ball kicked sad face japanese rom unused cut content' },
      { key: 'soldierHelmets', label: msg('settings-gameplay:soldier-helmets.label'), description: msg('settings-gameplay:soldier-helmets.description'), keywords: 'soldier helmet horns guard castle random unused cut content' },
      { key: 'cannonTroopers', label: msg('settings-gameplay:cannon-troopers.label'), description: msg('settings-gameplay:cannon-troopers.description'), keywords: 'cannon trooper soldier castle tower agahnim enemy unused cut content' },
      { key: 'largeHylianGlyphs', label: msg('settings-gameplay:large-hylian-glyphs.label'), description: msg('settings-gameplay:large-hylian-glyphs.description'), keywords: 'hylian script glyphs hieroglyphs book mudora japanese large cut content' },
      { key: 'wantedSignName', label: msg('settings-gameplay:wanted-sign-name.label'), description: msg('settings-gameplay:wanted-sign-name.description'), keywords: 'wanted sign kakariko name file poster japanese cut content' },
      { key: 'originalEasternSymbol', label: msg('settings-gameplay:original-eastern-symbol.label'), description: msg('settings-gameplay:original-eastern-symbol.description'), keywords: 'eastern palace symbol emblem japanese original cut content' },
    ],
  },
  {
    id: 'original-quirks', bundle: {},
    title: msg('settings-gameplay:section.original-quirks.title'),
    items: [
      { key: 'japaneseBehaviour', label: msg('settings-gameplay:japanese-behaviour.label'), description: msg('settings-gameplay:japanese-behaviour.description'), keywords: 'japanese original first version 1.0 behaviour glitch speedrun quirks cartridge' },
      { key: 'jaDashItems', label: msg('settings-gameplay:ja-dash-items.label'), description: msg('settings-gameplay:ja-dash-items.description'), keywords: 'item dash hook dash spinspeed super speed boots glitch japanese 1.0' },
      { key: 'jaSwimAnyone', label: msg('settings-gameplay:ja-swim-anyone.label'), description: msg('settings-gameplay:ja-swim-anyone.description'), keywords: 'fake flippers swim deep water glitch japanese 1.0' },
      { key: 'jaMirrorBlocks', label: msg('settings-gameplay:ja-mirror-blocks.label'), description: msg('settings-gameplay:ja-mirror-blocks.description'), keywords: 'mirror block erase push block glitch japanese 1.0' },
      { key: 'jaSuperBunny', label: msg('settings-gameplay:ja-super-bunny.label'), description: msg('settings-gameplay:ja-super-bunny.description'), keywords: 'super bunny moon pearl entrance glitch japanese 1.0' },
      { key: 'jaScreenEdges', label: msg('settings-gameplay:ja-screen-edges.label'), description: msg('settings-gameplay:ja-screen-edges.description'), keywords: 'mirror wrap screen wrap bottle adventure yba edge glitch japanese 1.0' },
      { key: 'jaFallTouch', label: msg('settings-gameplay:ja-fall-touch.label'), description: msg('settings-gameplay:ja-fall-touch.description'), keywords: 'pit fall enemy touch mothula glitch japanese 1.0' },
      { key: 'jaBombRecoil', label: msg('settings-gameplay:ja-bomb-recoil.label'), description: msg('settings-gameplay:ja-bomb-recoil.description'), keywords: 'bomb recoil blast direction glitch japanese 1.0' },
    ],
  },
  { id: 'cheats', title: msg('settings-gameplay:section.cheats.title'), items: [
    { key: 'cheatsEnabled', label: msg('settings-gameplay:cheats-enabled.label'), description: msg('settings-gameplay:cheats-enabled.description'), keywords: 'cheat cheats enable master gate ignore collision walk through walls noclip kill enemies magic' },
  ] },
  {
    id: 'vanilla-safe',
    title: msg('settings-gameplay:section.vanilla-safe.title'),
    items: [
      { key: 'vanillaSafe', label: msg('settings-gameplay:vanilla-safe.label'), description: msg('settings-gameplay:vanilla-safe.description'), keywords: 'vanilla safe parity original cartridge stock speedrun race lock' },
    ],
  },
];

export default sections;
export { meta };
