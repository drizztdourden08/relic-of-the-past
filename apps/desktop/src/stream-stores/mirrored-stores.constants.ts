/* @layer renderer-lib @kind constants */
import { useDeliveryQueueStore } from '@app/stores/delivery-queue-store';
import { useDialogSettingsStore } from '@app/stores/dialog-settings-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { useJapaneseGraphicsStore } from '@app/stores/japanese-graphics-store';
import { useLanguageGraphicsStore } from '@app/stores/language-graphics-store';
import { useLayoutMenuStore } from '@app/stores/layout-menu-store';
import { useLocationNotificationStore } from '@app/stores/location-notification-store';
import { useMapMemoryStore } from '@app/stores/map-memory-store';
import { useMapPageStore } from '@app/stores/map-page-store';
import { useNavigationOverlayStore } from '@app/stores/navigation-overlay-store';
import { usePauseMenuStore } from '@app/stores/pause-menu-store';
import { useSecondCartridgeStore } from '@app/stores/second-cartridge-store';
import { useSpriteAvailabilityStore } from '@app/stores/sprite-availability-store';
import { useTitleSettingsStore } from '@app/stores/title-settings-store';
import { maskAnnotations } from './mask-annotations';
import { maskDeliveries } from './mask-deliveries';
import { maskLocations } from './mask-locations';
import { mirrorStore } from './mirror-store';
import { whenStreaming } from './when-streaming';
import type { MirrorGroup, MirroredStore } from './stream-stores.type';

const MIRRORED_STORES: Readonly<Record<MirrorGroup, readonly MirroredStore[]>> = {
  look: [
    mirrorStore({
      name: 'dialog',
      store: useDialogSettingsStore,
      keys: [
        'box', 'font', 'fontScale', 'inkColor', 'strokeColor', 'strokeWidth', 'highlightPrimary', 'highlightSecondary',
        'boxOpacity', 'floatingGround', 'introTelepathyGround', 'groundFade', 'boxFit', 'groundColor', 'border',
        'borderThickness', 'borderTint', 'corner', 'cornerMark', 'cornerMarkAngle', 'texture', 'textureColor',
        'textureOpacity', 'textureAnimation', 'textureSpeed', 'textureScale', 'textureDensity', 'textureScatter',
        'buttonPrompts', 'prompts', 'autoSkipDialog',
      ],
    }),
    mirrorStore({
      name: 'title', store: useTitleSettingsStore, keys: ['screen', 'motion', 'followsProgress', 'sword', 'dimFlashes'],
    }),
    mirrorStore({
      name: 'hud',
      store: useHudSettingsStore,
      keys: [
        'mode', 'style', 'ratio', 'customW', 'customH', 'enhancedParts', 'heartMode', 'magicMode', 'countLayout',
        'countdownStyle', 'streamer', 'showMaxInYellow', 'pauseWords', 'originalLook', 'buttonSize', 'minimap',
        'hasOwnMaps',
      ],
    }),
    mirrorStore({ name: 'second-cartridge', store: useSecondCartridgeStore, keys: ['isImported'] }),
    mirrorStore({ name: 'map-memory', store: useMapMemoryStore, keys: ['memory'] }),
    mirrorStore({ name: 'map-page', store: useMapPageStore, keys: ['floor', 'room', 'zoom'] }),
    mirrorStore({ name: 'sprites', store: useSpriteAvailabilityStore, keys: ['available', 'revision'] }),
    mirrorStore({ name: 'language', store: useLanguageGraphicsStore, keys: ['pieces', 'japanese'] }),
    mirrorStore({
      name: 'japanese', store: useJapaneseGraphicsStore, keys: ['available', 'fontImported', 'menus', 'pause', 'ending'],
    }),
  ],
  menus: [
    mirrorStore({
      name: 'pause', store: usePauseMenuStore, keys: ['state', 'open', 'refusals', 'canConfirm', 'cursorActions'],
    }),
    mirrorStore({ name: 'quick', store: useLayoutMenuStore, keys: ['quickOpen'] }),
    mirrorStore({ name: 'delivery', store: useDeliveryQueueStore, keys: ['pending', 'delivering'], mask: whenStreaming(maskDeliveries) }),
    mirrorStore({
      name: 'location',
      store: useLocationNotificationStore,
      keys: ['screen', 'transition', 'showScreen', 'showTransition'],
      mask: maskLocations,
    }),
  ],
  navigation: [
    mirrorStore({
      name: 'navigation',
      store: useNavigationOverlayStore,
      keys: [
        'visible', 'mode', 'result', 'results', 'connections', 'fallHoleSpawns', 'respawnEntIds', 'crossings',
        'annotations', 'hiddenKinds', 'lockedTarget', 'lockedPath',
      ],
      mask: whenStreaming(maskAnnotations),
    }),
  ],
};

export { MIRRORED_STORES };
