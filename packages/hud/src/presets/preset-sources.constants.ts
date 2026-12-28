/* @layer shared-hud @kind data */
import arrowIndicatorJson from '../../data/presets/arrow-indicator.json';
import bombIndicatorJson from '../../data/presets/bomb-indicator.json';
import controlsBareJson from '../../data/presets/controls-bare.json';
import controlsBesideJson from '../../data/presets/controls-beside.json';
import controlsMapJson from '../../data/presets/controls-map.json';
import controlsPlateJson from '../../data/presets/controls-plate.json';
import controlsRingJson from '../../data/presets/controls-ring.json';
import dpadGroupJson from '../../data/presets/dpad-group.json';
import faceGroupJson from '../../data/presets/face-group.json';
import heartsJson from '../../data/presets/hearts.json';
import keyIndicatorJson from '../../data/presets/key-indicator.json';
import magicBarJson from '../../data/presets/magic-bar.json';
import walletJson from '../../data/presets/wallet.json';
import type { HudPresetSource } from './presets.type';

const PRESET_SOURCES: readonly HudPresetSource[] = [
  { id: 'controls-plate', name: { key: 'hud:preset.controls-plate.name' }, icon: '◍', json: controlsPlateJson },
  { id: 'controls-ring', name: { key: 'hud:preset.controls-ring.name' }, icon: '◯', json: controlsRingJson },
  { id: 'controls-bare', name: { key: 'hud:preset.controls-bare.name' }, icon: '◔', json: controlsBareJson },
  { id: 'controls-beside', name: { key: 'hud:preset.controls-beside.name' }, icon: '◐', json: controlsBesideJson },
  { id: 'controls-map', name: { key: 'hud:preset.controls-map.name' }, icon: '◫', json: controlsMapJson, menu: true },
  { id: 'hearts', name: { key: 'hud:preset.hearts.name' }, icon: '♥', json: heartsJson },
  { id: 'magic-bar', name: { key: 'hud:preset.magic-bar.name' }, icon: '◆', json: magicBarJson },
  { id: 'arrow-indicator', name: { key: 'hud:preset.arrow-indicator.name' }, icon: '➢', json: arrowIndicatorJson },
  { id: 'bomb-indicator', name: { key: 'hud:preset.bomb-indicator.name' }, icon: '●', json: bombIndicatorJson },
  { id: 'key-indicator', name: { key: 'hud:preset.key-indicator.name' }, icon: '⚷', json: keyIndicatorJson },
  { id: 'wallet', name: { key: 'hud:preset.wallet.name' }, icon: '🪙', json: walletJson },
  { id: 'face-group', name: { key: 'hud:preset.face-group.name' }, icon: '◉', json: faceGroupJson },
  { id: 'dpad-group', name: { key: 'hud:preset.dpad-group.name' }, icon: '✚', json: dpadGroupJson },
];

export { PRESET_SOURCES };
