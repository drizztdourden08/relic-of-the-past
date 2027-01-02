/* @layer renderer-components @kind logic */
import { hostsFileSelect } from '@rotp/features';
import type { EdgeGlowRenderer, ViewportInfo } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { useFileSelectStore } from '@app/stores/file-select-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { DEATH } from './death-magic-frame.constants';
import type { DeathMagicClock } from './death-magic-frame.type';

const isEnhancedDeath = (view: ViewportInfo | null): view is ViewportInfo =>
  view?.mainModule === DEATH.module && view.submodule >= DEATH.iris &&
  view.submodule < DEATH.revival && liveSettingsNow()?.vanillaSafe === false;

const isHosted = (): boolean => {
  const look = useFileSelectStore.getState().look;
  const { mode, style } = useHudSettingsStore.getState();
  return hostsFileSelect({ fileSelectLook: look, hudMode: mode, hudStyle: style });
};

const ease = (value: number): number => {
  const t = Math.min(Math.max(0, value), 1);
  return t * t * (3 - 2 * t);
};

const offset = (world: number, camera: number): number => ((world - camera + 32768) & 65535) - 32768;

const deathMagicFrame = (view: ViewportInfo | null, clock: DeathMagicClock, now: number): Parameters<EdgeGlowRenderer['render']>[3] => {
  if (!isEnhancedDeath(view)) {
    clock.step = -1;
    return null;
  }
  const { submodule, linkX, linkY, cameraX, cameraY, cameraLockShiftX, cameraLockShiftY, extraLeftRight, extraTopBottom, snesWidth, snesHeight } = view;
  const hosted = isHosted();
  const floatStep = hosted ? DEATH.letters : DEATH.menu;
  if (clock.step < 0 || submodule < clock.step) clock.enteredAt = now;
  if (clock.step < floatStep && submodule >= floatStep) clock.roseAt = now;
  clock.step = submodule;
  const time = Math.max(0, (now - clock.enteredAt) / 1000);
  const rise = hosted ? ease((now - clock.roseAt) / 650) : 1;
  const floatY = (extraTopBottom + (hosted ? 71 : 44)) / snesHeight;
  return {
    linkX: (offset(linkX, cameraX) + cameraLockShiftX + extraLeftRight + 8) / snesWidth,
    linkY: (offset(linkY, cameraY) + cameraLockShiftY + extraTopBottom + 14) / snesHeight,
    centerX: 0.5,
    centerY: 0.5 + (floatY - 0.5) * rise,
    time,
    zoom: 1 + ease(time / 1.65) * 1.4,
    strength: ease(time / 0.7),
    stage: submodule,
    menu: submodule >= floatStep,
    hosted,
    capture: submodule === DEATH.swoon,
  };
};

export { deathMagicFrame };
