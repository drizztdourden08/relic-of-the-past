/* @layer renderer-app @kind config */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta, SectionDef } from '@drizztdourden08/brock-react';
import { asDayMinutes } from '@app/settings-controls/graphics/as-day-minutes';
import { asHour } from '@app/settings-controls/graphics/as-hour';
import { LIGHT_TIME_CHOICES } from '@app/settings-controls/graphics/light-time-choices.constants';
import { RAIN_SHOWER_CHOICES } from '@app/settings-controls/graphics/rain-shower-choices.constants';
import { SEASON_CHOICES } from '@app/settings-controls/graphics/season-choices.constants';
import { asSwipeTime } from '@app/settings-controls/original-picture/as-swipe-time';

const meta: ScreenMeta = { title: msg('data-manager:settings-sections.title.graphics'), icon: 'palette', order: 2, keywords: ['graphics', 'renderer', 'filter', 'sprite', 'mode 7', 'rupees'] };

const sections: SectionDef[] = [
  {
    id: 'rendering',
    title: msg('settings-graphics:section.rendering.title'),
    subsections: [
      {
        id: 'rendering-engine',
        title: msg('settings-graphics:section.rendering-engine.title'),
        items: [
          { key: 'newRenderer', label: msg('settings-graphics:new-renderer.label'), description: msg('settings-graphics:new-renderer.description'), keywords: 'ppu renderer engine optimized fast' },
          { key: 'enhancedMode7', label: msg('settings-graphics:enhanced-mode7.label'), description: msg('settings-graphics:enhanced-mode7.description'), keywords: 'mode7 map resolution hd smooth' },
          { key: 'noSpriteLimits', label: msg('settings-graphics:no-sprite-limits.label'), description: msg('settings-graphics:no-sprite-limits.description'), keywords: 'sprite limit scanline flicker' },
        ],
      },
      {
        id: 'rendering-quality',
        title: msg('settings-graphics:section.rendering-quality.title'),
        items: [
          { key: 'linearFiltering', label: msg('settings-graphics:linear-filtering.label'), description: msg('settings-graphics:linear-filtering.description'), hint: msg('settings-graphics:linear-filtering.hint'), keywords: 'filter smooth pixel crisp bilinear' },
          { key: 'dimFlashes', label: msg('settings-graphics:dim-flashes.label'), description: msg('settings-graphics:dim-flashes.description'), keywords: 'flash dim reduce epilepsy accessibility' },
        ],
      },
    ],
  },
  {
    id: 'enhancements',
    title: msg('settings-graphics:section.enhancements.title'),
    subsections: [
      {
        id: 'enhancements-overworld',
        title: msg('settings-graphics:section.enhancements-overworld.title'),
        items: [
          { key: 'overworldEdgeEffect', label: msg('settings-graphics:overworld-edge-effect.label'), description: msg('settings-graphics:overworld-edge-effect.description'), keywords: 'edge glow mirror blur voronoi overworld widescreen border' },
          { key: 'postProcessingShadows', label: msg('settings-graphics:light-and-shadows.label'), description: msg('settings-graphics:light-and-shadows.description'), keywords: 'light shadow shadows sun lamp window night rain dawn evening 2d hd' },
          { key: 'hdWeather', label: msg('settings-graphics:hd-weather.label'), description: msg('settings-graphics:hd-weather.description'), keywords: 'rain storm lightning thunder mist fog cloud clouds forest woods sky weather wind 2d hd' },
          { key: 'rainShowers', label: msg('settings-graphics:rain-showers.label'), description: msg('settings-graphics:rain-showers.description'), keywords: 'rain shower showers storm thunder lightning puddle wet weather random often rare', control: { kind: 'choice', options: RAIN_SHOWER_CHOICES } },
          { key: 'lightTime', label: msg('settings-graphics:light-time.label'), description: msg('settings-graphics:light-time.description'), keywords: 'time day night clock sun moon light story fixed', control: { kind: 'choice', options: LIGHT_TIME_CHOICES } },
          { key: 'lightDayMinutes', label: msg('settings-graphics:light-day-minutes.label'), description: msg('settings-graphics:light-day-minutes.description'), keywords: 'time day night length minutes speed sun moon light', control: { kind: 'range', min: 6, max: 90, step: 3, format: asDayMinutes } },
          { key: 'lightHour', label: msg('settings-graphics:light-hour.label'), description: msg('settings-graphics:light-hour.description'), keywords: 'time hour clock fixed noon night dawn light', control: { kind: 'range', min: 0, max: 23.5, step: 0.5, format: asHour } },
          { key: 'seasons', label: msg('settings-graphics:seasons.label'), description: msg('settings-graphics:seasons.description'), keywords: 'season seasons summer autumn fall winter spring leaves blossom year calendar trees grass colors', control: { kind: 'choice', options: SEASON_CHOICES } },
          { key: 'seasonLeaves', label: msg('settings-graphics:season-leaves.label'), description: msg('settings-graphics:season-leaves.description'), keywords: 'leaves leaf petals blossom wind autumn fall spring seasons ground physics' },
          { key: 'hdGround', label: msg('settings-graphics:hd-ground.label'), description: msg('settings-graphics:hd-ground.description'), keywords: 'ground grass tall meadow dirt path earth soil hd shader' },
          { key: 'hdStone', label: msg('settings-graphics:hd-stone.label'), description: msg('settings-graphics:hd-stone.description'), keywords: 'ground stone paving cobble bridge slab brick planks sand desert dune hd shader' },
          { key: 'hdWalls', label: msg('settings-graphics:hd-walls.label'), description: msg('settings-graphics:hd-walls.description'), keywords: 'ground wall walls cliff cliffs rock cave dungeon masonry moss ledge border hd shader' },
          { key: 'hdWater', label: msg('settings-graphics:hd-water.label'), description: msg('settings-graphics:hd-water.description'), keywords: 'water lake river sea fall falls waterfall swamp waves hd shader' },
        ],
      },
      {
        id: 'enhancements-original',
        title: msg('settings-graphics:section.enhancements-original.title'),
        items: [
          { key: 'pictureSwipe', label: msg('settings-graphics:picture-swipe.label'), description: msg('settings-graphics:picture-swipe.description'), keywords: 'original vanilla compare swipe before after effects off' },
          { key: 'pictureSwipeSeconds', label: msg('settings-graphics:picture-swipe-seconds.label'), description: msg('settings-graphics:picture-swipe-seconds.description'), keywords: 'swipe time speed seconds original', control: { kind: 'range', min: 0, max: 4, step: 0.2, format: asSwipeTime } },
          { key: 'pictureSwipeKey', label: msg('settings-graphics:picture-swipe-key.label'), description: msg('settings-graphics:picture-swipe-key.description'), keywords: 'key button shortcut original swipe' },
        ],
      },
      {
        id: 'enhancements-items',
        title: msg('settings-graphics:section.enhancements-items.title'),
        items: [
          { key: 'coloredRupees', label: msg('settings-graphics:colored-rupees.label'), description: msg('settings-graphics:colored-rupees.description'), keywords: 'rupee rupees colour color gem gold silver purple money drop' },
          { key: 'itemSheen', label: msg('settings-graphics:item-sheen.label'), description: msg('settings-graphics:item-sheen.description'), keywords: 'sheen shine glint sparkle shimmer highlight item drop' },
        ],
      },
      {
        id: 'enhancements-indoor',
        title: msg('settings-graphics:section.enhancements-indoor.title'),
        items: [
          { key: 'hideSpaceBeyondWalls', label: msg('settings-graphics:hide-space-beyond-walls.label'), description: msg('settings-graphics:hide-space-beyond-walls.description'), keywords: 'hide space beyond walls backdrop background black indoor house cave sanctuary surround' },
          { key: 'clearOldRoomEnemies', label: msg('settings-graphics:clear-old-room-enemies.label'), description: msg('settings-graphics:clear-old-room-enemies.description'), keywords: 'enemy enemies room door transition scroll scrambled garbled glitch blocks sprite graphics clear disappear' },
        ],
      },
    ],
  },
  {
    id: 'appearance',
    title: msg('settings-graphics:section.appearance.title'),
    items: [
      { key: 'linkSprite', label: msg('settings-graphics:link-sprite.label'), description: msg('settings-graphics:link-sprite.description'), keywords: 'player sprite character appearance custom zspr' },
      { key: 'spriteReplacement', label: msg('settings-graphics:sprite-replacement.label'), description: msg('settings-graphics:sprite-replacement.description'), keywords: 'sprite packs people enemies bosses items room doorway replace custom art rspr' },
    ],
  },
];

export default sections;
export { meta };
