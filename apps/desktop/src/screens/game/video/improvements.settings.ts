/* @layer renderer-app @kind config */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenMeta, SectionDef } from '@drizztdourden08/brock-react';
import { asDayMinutes } from '@app/settings-controls/graphics/as-day-minutes';
import { asHour } from '@app/settings-controls/graphics/as-hour';
import { LIGHT_TIME_CHOICES } from '@app/settings-controls/graphics/light-time-choices.constants';
import { FLAME_STYLE_CHOICES } from '@app/settings-controls/graphics/flame-style-choices.constants';
import { RAIN_SHOWER_CHOICES } from '@app/settings-controls/graphics/rain-shower-choices.constants';
import { SEASON_CHOICES } from '@app/settings-controls/graphics/season-choices.constants';
import { asSwipeTime } from '@app/settings-controls/original-picture/as-swipe-time';

import { PICTURE_BUNDLES } from '@app/settings-controls/improvements/picture-bundles.constants';

const meta: ScreenMeta = { title: msg('settings-improvements:title'), icon: 'sparkles', order: 2, keywords: ['improvements', 'effects', 'light', 'shadows', 'water', 'weather', 'original'] };

const sections: SectionDef[] = [
  {
    id: 'improvements-all',
    title: msg('settings-improvements:section.all'),
    items: [
      { key: 'picturePreset', label: msg('settings-improvements:preset.label'), description: msg('settings-improvements:preset.description'), keywords: 'preset original calm everything all effects' },
    ],
  },
  {
    id: 'picture-comparison',
    title: msg('settings-improvements:section.compare'),
    bundle: {},
    items: [
      { key: 'pictureSwipe', label: msg('settings-graphics:picture-swipe.label'), description: msg('settings-graphics:picture-swipe.description'), keywords: 'original vanilla compare swipe before after effects off' },
      { key: 'pictureSwipeSeconds', label: msg('settings-graphics:picture-swipe-seconds.label'), description: msg('settings-graphics:picture-swipe-seconds.description'), keywords: 'swipe time speed seconds original', control: { kind: 'range', min: 0, max: 4, step: 0.2, format: asSwipeTime } },
      { key: 'pictureSwipeKey', label: msg('settings-graphics:picture-swipe-key.label'), description: msg('settings-graphics:picture-swipe-key.description'), keywords: 'key button shortcut original swipe' },
    ],
  },
  {
    id: 'improvements-light',
    bundle: PICTURE_BUNDLES.light,
    title: msg('settings-improvements:section.light'),
    items: [
      { key: 'postProcessingShadows', label: msg('settings-graphics:light-and-shadows.label'), description: msg('settings-graphics:light-and-shadows.description'), keywords: 'light shadow shadows sun lamp window night rain dawn evening 2d hd' },
      { key: 'lightTime', label: msg('settings-graphics:light-time.label'), description: msg('settings-graphics:light-time.description'), keywords: 'time day night clock sun moon light story fixed', control: { kind: 'choice', options: LIGHT_TIME_CHOICES } },
      { key: 'lightDayMinutes', label: msg('settings-graphics:light-day-minutes.label'), description: msg('settings-graphics:light-day-minutes.description'), keywords: 'time day night length minutes speed sun moon light', control: { kind: 'range', min: 6, max: 90, step: 3, format: asDayMinutes } },
      { key: 'lightHour', label: msg('settings-graphics:light-hour.label'), description: msg('settings-graphics:light-hour.description'), keywords: 'time hour clock fixed noon night dawn light', control: { kind: 'range', min: 0, max: 23.5, step: 0.5, format: asHour } },
      { key: 'pictureParts.sunShadows', label: msg('settings-improvements:sun-shadows.label'), description: msg('settings-improvements:sun-shadows.description'), keywords: 'sun shadow shadows tree trees house cliff land' },
      { key: 'pictureParts.figureShadows', label: msg('settings-improvements:figure-shadows.label'), description: msg('settings-improvements:figure-shadows.description'), keywords: 'shadow shadows figures link enemies people' },
      { key: 'pictureParts.feetLine', label: msg('settings-improvements:feet-line.label'), description: msg('settings-improvements:feet-line.description'), keywords: 'feet line dark ground contact' },
      { key: 'pictureParts.litWindows', label: msg('settings-improvements:lit-windows.label'), description: msg('settings-improvements:lit-windows.description'), keywords: 'window windows house night glow' },
      { key: 'pictureParts.litDoorways', label: msg('settings-improvements:lit-doorways.label'), description: msg('settings-improvements:lit-doorways.description'), keywords: 'door doors doorway night glow' },
      { key: 'pictureParts.roomLight', label: msg('settings-improvements:room-light.label'), description: msg('settings-improvements:room-light.description'), keywords: 'room rooms indoors house cave dungeon light' },
      { key: 'pictureParts.roomWindows', label: msg('settings-improvements:room-windows.label'), description: msg('settings-improvements:room-windows.description'), keywords: 'window sun daylight room indoors' },
      { key: 'pictureParts.roomCorners', label: msg('settings-improvements:room-corners.label'), description: msg('settings-improvements:room-corners.description'), keywords: 'corner corners dark room indoors' },
      { key: 'pictureParts.addedLamps', label: msg('settings-improvements:added-lamps.label'), description: msg('settings-improvements:added-lamps.description'), keywords: 'lamp lamps torch room indoors' },
      { key: 'pictureParts.carriedLamps', label: msg('settings-improvements:carried-lamps.label'), description: msg('settings-improvements:carried-lamps.description'), keywords: 'lamp lantern guard people enemy carry' },
      { key: 'pictureParts.magicLight', label: msg('settings-improvements:magic-light.label'), description: msg('settings-improvements:magic-light.description'), keywords: 'magic fire rod glow creature light' },
      { key: 'pictureParts.swordGlow', label: msg('settings-improvements:sword-glow.label'), description: msg('settings-improvements:sword-glow.description'), keywords: 'sword master tempered golden blade glow shine sparks light' },
      { key: 'pictureParts.realFire', label: msg('settings-improvements:real-fire.label'), description: msg('settings-improvements:real-fire.description'), keywords: 'fire flame torch hearth forge camp sparks smoke' },
      { key: 'flameStyle', label: msg('settings-improvements:flame-style.label'), description: msg('settings-improvements:flame-style.description'), keywords: 'fire flame style pixel art modern realistic smooth', control: { kind: 'choice', options: FLAME_STYLE_CHOICES } },
      { key: 'pictureParts.darkWorldColors', label: msg('settings-improvements:dark-world-colors.label'), description: msg('settings-improvements:dark-world-colors.description'), keywords: 'dark world colours colors violet sun light' },
      { key: 'pictureParts.airLight', label: msg('settings-improvements:air-light.label'), description: msg('settings-improvements:air-light.description'), keywords: 'sunbeam beam dust glow bloom air' },
    ],
  },
  {
    id: 'improvements-ground',
    bundle: PICTURE_BUNDLES.ground,
    title: msg('settings-improvements:section.ground'),
    items: [
      { key: 'hdGround', label: msg('settings-graphics:hd-ground.label'), description: msg('settings-graphics:hd-ground.description'), keywords: 'ground floor grass stone sand wall cliff earth hd shader' },
      { key: 'pictureParts.groundGrass', label: msg('settings-improvements:ground-grass.label'), description: msg('settings-improvements:ground-grass.description'), keywords: 'ground grass tall meadow dirt path earth soil flowers' },
      { key: 'pictureParts.groundMoves', label: msg('settings-improvements:ground-moves.label'), description: msg('settings-improvements:ground-moves.description'), keywords: 'tall grass sway wind move cut walk' },
      { key: 'pictureParts.groundShades', label: msg('settings-improvements:ground-shades.label'), description: msg('settings-improvements:ground-shades.description'), keywords: 'grass blades small shadow shade ground' },
      { key: 'pictureParts.groundStone', label: msg('settings-improvements:ground-stone.label'), description: msg('settings-improvements:ground-stone.description'), keywords: 'ground stone paving cobble bridge slab brick planks sand desert dune' },
      { key: 'pictureParts.groundFloors', label: msg('settings-improvements:ground-floors.label'), description: msg('settings-improvements:ground-floors.description'), keywords: 'floor floors room house cave dungeon boards tiles indoors' },
      { key: 'pictureParts.groundWalls', label: msg('settings-improvements:ground-walls.label'), description: msg('settings-improvements:ground-walls.description'), keywords: 'wall walls cliff cliffs rock cave dungeon masonry moss ledge border' },
      { key: 'pictureParts.groundSpikes', label: msg('settings-improvements:ground-spikes.label'), description: msg('settings-improvements:ground-spikes.description'), keywords: 'spike spikes trap traps blade sliding sparks floor steel brass' },
    ],
  },
  {
    id: 'improvements-water',
    bundle: PICTURE_BUNDLES.water,
    title: msg('settings-improvements:section.water'),
    items: [
      { key: 'hdWater', label: msg('settings-graphics:hd-water.label'), description: msg('settings-graphics:hd-water.description'), keywords: 'water lake river sea fall falls waterfall swamp waves hd shader' },
      { key: 'pictureParts.waterOpen', label: msg('settings-improvements:water-open.label'), description: msg('settings-improvements:water-open.description'), keywords: 'lake river sea waves ripples mirror reflection' },
      { key: 'pictureParts.waterFalls', label: msg('settings-improvements:water-falls.label'), description: msg('settings-improvements:water-falls.description'), keywords: 'waterfall fall spray foam' },
      { key: 'pictureParts.waterPools', label: msg('settings-improvements:water-pools.label'), description: msg('settings-improvements:water-pools.description'), keywords: 'pool water indoors cave dungeon' },
      { key: 'pictureParts.waterWake', label: msg('settings-improvements:water-wake.label'), description: msg('settings-improvements:water-wake.description'), keywords: 'wake swim dive diving flippers trail' },
      { key: 'pictureParts.waterSplashes', label: msg('settings-improvements:water-splashes.label'), description: msg('settings-improvements:water-splashes.description'), keywords: 'splash drops jump bomb' },
    ],
  },
  {
    id: 'improvements-weather',
    bundle: PICTURE_BUNDLES.weather,
    title: msg('settings-improvements:section.weather'),
    items: [
      { key: 'hdWeather', label: msg('settings-graphics:hd-weather.label'), description: msg('settings-graphics:hd-weather.description'), keywords: 'rain storm lightning thunder mist fog cloud clouds forest woods sky weather wind 2d hd' },
      { key: 'rainShowers', label: msg('settings-graphics:rain-showers.label'), description: msg('settings-graphics:rain-showers.description'), keywords: 'rain shower showers storm thunder lightning puddle wet weather random often rare', control: { kind: 'choice', options: RAIN_SHOWER_CHOICES } },
      { key: 'showerGapMinutes', label: msg('settings-graphics:shower-gap-minutes.label'), description: msg('settings-graphics:shower-gap-minutes.description'), keywords: 'rain snow shower showers time between gap dry minutes weather often rare', control: { kind: 'range', min: 0, max: 60, step: 5, format: asDayMinutes } },
      { key: 'pictureParts.rain', label: msg('settings-improvements:rain.label'), description: msg('settings-improvements:rain.description'), keywords: 'rain storm' },
      { key: 'pictureParts.fog', label: msg('settings-improvements:fog.label'), description: msg('settings-improvements:fog.description'), keywords: 'fog mist woods' },
      { key: 'pictureParts.treetops', label: msg('settings-improvements:treetops.label'), description: msg('settings-improvements:treetops.description'), keywords: 'treetops forest woods crowns shade canopy' },
      { key: 'pictureParts.cloudShadows', label: msg('settings-improvements:cloud-shadows.label'), description: msg('settings-improvements:cloud-shadows.description'), keywords: 'cloud clouds shadow sky' },
      { key: 'pictureParts.wetGround', label: msg('settings-improvements:wet-ground.label'), description: msg('settings-improvements:wet-ground.description'), keywords: 'wet ground puddle puddles rain' },
      { key: 'pictureParts.lightning', label: msg('settings-improvements:lightning.label'), description: msg('settings-improvements:lightning.description'), keywords: 'lightning thunder storm flash' },
      { key: 'pictureParts.groveRays', label: msg('settings-improvements:grove-rays.label'), description: msg('settings-improvements:grove-rays.description'), keywords: 'grove rays pedestal light trees' },
    ],
  },
  {
    id: 'improvements-seasons',
    bundle: PICTURE_BUNDLES.seasons,
    title: msg('settings-graphics:seasons.label'),
    items: [
      { key: 'seasons', label: msg('settings-graphics:seasons.label'), description: msg('settings-graphics:seasons.description'), keywords: 'season seasons summer autumn fall winter spring leaves blossom year calendar trees grass colors', control: { kind: 'choice', options: SEASON_CHOICES } },
      { key: 'seasonDays', label: msg('settings-graphics:season-days.label'), description: msg('settings-graphics:season-days.description'), keywords: 'season seasons length days year long short duration calendar', control: { kind: 'range', min: 1, max: 30, step: 1 } },
      { key: 'pictureParts.leaves', label: msg('settings-improvements:leaves.label'), description: msg('settings-improvements:leaves.description'), keywords: 'leaves leaf petals blossom autumn fall spring ground' },
      { key: 'pictureParts.winter', label: msg('settings-improvements:winter.label'), description: msg('settings-improvements:winter.description'), keywords: 'winter snow footprints flakes cold' },
      { key: 'pictureParts.darkWinter', label: msg('settings-improvements:dark-winter.label'), description: msg('settings-improvements:dark-winter.description'), keywords: 'winter ash cinder dark world' },
      { key: 'pictureParts.wind', label: msg('settings-improvements:wind.label'), description: msg('settings-improvements:wind.description'), keywords: 'wind breeze gust grass clouds rain' },
    ],
  },
  {
    id: 'improvements-enemies',
    title: msg('settings-improvements:section.enemies'),
    items: [
      { key: 'enemyBurn', label: msg('settings-improvements:enemy-burn.label'), description: msg('settings-improvements:enemy-burn.description'), keywords: 'enemy enemies defeat death burn fire embers ash puff' },
    ],
  },
  {
    id: 'improvements-edge',
    title: msg('settings-improvements:section.edge'),
    items: [
      { key: 'overworldEdgeEffect', label: msg('settings-graphics:overworld-edge-effect.label'), description: msg('settings-graphics:overworld-edge-effect.description'), keywords: 'edge glow mirror blur voronoi overworld widescreen border' },
    ],
  },
];

export default sections;
export { meta };
