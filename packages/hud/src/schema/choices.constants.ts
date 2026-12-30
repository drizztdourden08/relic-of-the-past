/* @layer shared-hud @kind constants */
import { choicesOf } from './choices-of';
import type {
  HudBarSpec, HudBlend, HudCorner, HudFrameArt, HudHeroPiece, HudHeroPose, HudHeroSpec, HudLinkSpec, HudListName, HudMenuPress,
  HudNoticeAnchor, HudNoticeStack, HudQuickMenu, HudScroll,
} from '../types';

const HUD_SIDES = choicesOf<'up' | 'down' | 'left' | 'right'>({
  up: { key: 'hud:schema.side.up' },
  down: { key: 'hud:schema.side.down' },
  left: { key: 'hud:schema.side.left' },
  right: { key: 'hud:schema.side.right' },
});

const HUD_PRESSES = choicesOf<HudMenuPress>({
  confirm: { key: 'hud:schema.press.confirm' },
  cancel: { key: 'hud:schema.press.cancel' },
  pause: { key: 'hud:schema.press.pause' },
  map: { key: 'hud:schema.press.map' },
  'slot-any': { key: 'hud:schema.press.slot-any' },
  up: { key: 'hud:schema.side.up' },
  down: { key: 'hud:schema.side.down' },
  left: { key: 'hud:schema.side.left' },
  right: { key: 'hud:schema.side.right' },
  'face-top': { key: 'hud:schema.press.face-top' },
  'face-left': { key: 'hud:schema.press.face-left' },
  'shoulder-left': { key: 'hud:schema.press.shoulder-left' },
  'shoulder-right': { key: 'hud:schema.press.shoulder-right' },
  'trigger-left': { key: 'hud:schema.press.trigger-left' },
  'trigger-right': { key: 'hud:schema.press.trigger-right' },
  'stick-right': { key: 'hud:schema.press.stick-right' },
  'look-up': { key: 'hud:schema.press.look-up' },
  'look-down': { key: 'hud:schema.press.look-down' },
  'look-left': { key: 'hud:schema.press.look-left' },
  'look-right': { key: 'hud:schema.press.look-right' },
});

const HUD_LISTS = choicesOf<HudListName>({
  items: { key: 'hud:schema.list-name.items' },
  bottles: { key: 'hud:schema.list-name.bottles' },
  medallions: { key: 'hud:schema.list-name.medallions' },
  tools: { key: 'hud:schema.list-name.tools' },
  swords: { key: 'hud:schema.list-name.swords' },
  shields: { key: 'hud:schema.list-name.shields' },
  mails: { key: 'hud:schema.list-name.mails' },
  gloves: { key: 'hud:schema.list-name.gloves' },
  bows: { key: 'hud:schema.list-name.bows' },
  boomerangs: { key: 'hud:schema.list-name.boomerangs' },
  gear: { key: 'hud:schema.list-name.gear' },
  passives: { key: 'hud:schema.list-name.passives' },
  versions: { key: 'hud:schema.list-name.versions' },
  pendants: { key: 'hud:schema.list-name.pendants' },
  crystals: { key: 'hud:schema.list-name.crystals' },
  'sword-parts': { key: 'hud:schema.list-name.sword-parts' },
  basket: { key: 'hud:schema.list-name.basket' },
  'map-rooms': { key: 'hud:schema.list-name.map-rooms' },
  'map-floors': { key: 'hud:schema.list-name.map-floors' },
  'save-files': { key: 'hud:schema.list-name.save-files' },
  letters: { key: 'hud:schema.list-name.letters' },
  'name-boxes': { key: 'hud:schema.list-name.name-boxes' },
  'start-places': { key: 'hud:schema.list-name.start-places' },
  'dungeon-items': { key: 'hud:schema.list-name.dungeon-items' },
  slots: { key: 'hud:schema.list-name.slots' },
  roles: { key: 'hud:schema.list-name.roles' },
  pages: { key: 'hud:schema.list-name.pages' },
  hints: { key: 'hud:schema.list-name.hints' },
});

const HUD_POSES = choicesOf<HudHeroPose>({
  stand: { key: 'hud:schema.pose.stand' },
  swing: { key: 'hud:schema.pose.swing' },
  use: { key: 'hud:schema.pose.use' },
  walk: { key: 'hud:schema.pose.walk' },
  guard: { key: 'hud:schema.pose.guard' },
  charge: { key: 'hud:schema.pose.charge' },
  bow: { key: 'hud:schema.pose.bow' },
});

const HUD_HERO_PIECES = choicesOf<HudHeroPiece>({
  sword: { key: 'hud:schema.piece.sword' },
  shield: { key: 'hud:schema.piece.shield' },
  mail: { key: 'hud:schema.piece.mail' },
  gloves: { key: 'hud:schema.piece.gloves' },
  bow: { key: 'hud:schema.piece.bow' },
});

const HUD_HERO_PLACES = choicesOf<HudHeroSpec['place']>({
  here: { key: 'hud:schema.hero-place.here' },
  'in-game': { key: 'hud:schema.hero-place.in-game' },
});

const HUD_LINK_BENDS = choicesOf<NonNullable<HudLinkSpec['bend']>>({
  straight: { key: 'hud:schema.bend.straight' },
  elbow: { key: 'hud:schema.bend.elbow' },
});

const HUD_BAR_WAYS = choicesOf<NonNullable<HudBarSpec['toward']>>({
  right: { key: 'hud:schema.side.right' },
  left: { key: 'hud:schema.side.left' },
  up: { key: 'hud:schema.side.up' },
  down: { key: 'hud:schema.side.down' },
});

const HUD_RELEASES = choicesOf<HudQuickMenu['onRelease']>({
  use: { key: 'hud:schema.release.use' },
  pick: { key: 'hud:schema.release.pick' },
  nothing: { key: 'hud:schema.release.nothing' },
});

const HUD_GAME_SPEEDS = choicesOf<HudQuickMenu['game']>({
  stop: { key: 'hud:schema.game.stop' },
  slow: { key: 'hud:schema.game.slow' },
  run: { key: 'hud:schema.game.run' },
});

const HUD_SCROLLS = choicesOf<HudScroll>({
  x: { key: 'hud:schema.scroll.x' },
  y: { key: 'hud:schema.scroll.y' },
  'round-x': { key: 'hud:schema.scroll.round-x' },
  'round-y': { key: 'hud:schema.scroll.round-y' },
});

const HUD_CORNERS = choicesOf<HudCorner>({
  round: { key: 'hud:schema.corner.round' },
  cut: { key: 'hud:schema.corner.cut' },
});

const HUD_FRAMES = choicesOf<HudFrameArt>({
  green: { key: 'hud:schema.frame.green' },
  blue: { key: 'hud:schema.frame.blue' },
  yellow: { key: 'hud:schema.frame.yellow' },
  grey: { key: 'hud:schema.frame.grey' },
  red: { key: 'hud:schema.frame.red' },
});

const HUD_BLENDS = choicesOf<HudBlend>({
  normal: { key: 'hud:schema.blend.normal' },
  multiply: { key: 'hud:schema.blend.multiply' },
  screen: { key: 'hud:schema.blend.screen' },
  overlay: { key: 'hud:schema.blend.overlay' },
  'soft-light': { key: 'hud:schema.blend.soft-light' },
});

const HUD_NOTICE_ANCHORS = choicesOf<HudNoticeAnchor>({
  'top-left': { key: 'hud:schema.anchor.top-left' },
  top: { key: 'hud:schema.anchor.top' },
  'top-right': { key: 'hud:schema.anchor.top-right' },
  'bottom-left': { key: 'hud:schema.anchor.bottom-left' },
  bottom: { key: 'hud:schema.anchor.bottom' },
  'bottom-right': { key: 'hud:schema.anchor.bottom-right' },
});

const HUD_NOTICE_STACKS = choicesOf<HudNoticeStack>({
  down: { key: 'hud:schema.side.down' },
  up: { key: 'hud:schema.side.up' },
});

export {
  HUD_BAR_WAYS, HUD_BLENDS, HUD_CORNERS, HUD_FRAMES, HUD_GAME_SPEEDS, HUD_HERO_PIECES, HUD_HERO_PLACES, HUD_LINK_BENDS, HUD_LISTS,
  HUD_NOTICE_ANCHORS, HUD_NOTICE_STACKS, HUD_POSES, HUD_PRESSES, HUD_RELEASES, HUD_SCROLLS, HUD_SIDES,
};
