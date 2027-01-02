/* @layer renderer-components @kind hook */
import { useEffect, type RefObject } from 'react';
import { requireHostApi } from '@drizztdourden08/brock-react';
import { deriveUIMode, getModule } from '@rotp/game-core';
import { outdoorScreenOf, resolveCurrentScreen } from '@rotp/game-data';
import { liveSettingsNow } from '@app/game/live-settings';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { effectsWanted } from './effects-wanted';
import { performanceGpu } from './performance-gpu';
import { performanceOverlays } from './performance-overlays';
import { performanceQueue } from './performance-queue';
import { performanceWindow } from './performance-window';

const picture = (canvas: HTMLCanvasElement | null) => {
  const settings = liveSettingsNow();
  return { width: canvas?.width, height: canvas?.height, viewportWidth: window.innerWidth, viewportHeight: window.innerHeight,
    devicePixelRatio: window.devicePixelRatio, effects: settings && effectsWanted(settings) };
};

const location = (state: number, roomId: number, areaId: number, [x, y]: readonly [number, number]) => {
  const ui = useGameUIStore.getState();
  const indoor = Boolean(state & 0x10000);
  const map = { ...ui.map, isIndoors: indoor, roomIndex: roomId, overworldAreaIndex: areaId, linkX: x, linkY: y };
  const module = state & 255, submodule = (state >> 8) & 255;
  const mode = deriveUIMode(module, submodule, map.overworldScreenIndex);
  if (mode === 'title' || mode === 'credits') return { mode, module, submodule };
  const screen = resolveCurrentScreen({ ...map, overworldScreenIndex: outdoorScreenOf(map) });
  return { mode, module, submodule, indoor, darkWorld: Boolean(state & 0x20000),
    roomId, areaId, x, y, screenId: screen?.id, screenName: screen?.name };
};

const usePerformanceLog = (status: string, enabled: boolean, profileId: string | undefined, canvas: RefObject<HTMLCanvasElement | null>): void => {
  useEffect(() => {
    if (!enabled || !profileId || status !== 'running') return;
    const mod = getModule();
    if (!mod) return;
    const api = requireHostApi();
    if (typeof api.appendPerformanceLog !== 'function') return;
    const sessionId = crypto.randomUUID();
    const queue = performanceQueue(records => api.appendPerformanceLog({ profileId, records }));
    const add = (record: object) => queue.add({ ts: new Date().toISOString(), sessionId, ...record });
    const sample = performanceWindow(add, () => ({ overlayGpuMs: performanceGpu.take() }));
    let resetGap = true;
    let closed = false;
    const visibility = () => {
      resetGap = true;
      sample.finish();
      performanceOverlays.clear();
      add({ kind: 'visibility', hidden: document.hidden });
      void queue.flush();
    };
    performanceOverlays.observe(true);
    mod.onPerformanceFrame = (...args) => {
      const [now, gap, simulation, draw, total, frame, steps, state, room, area, x, y] = args;
      if (!document.hidden) {
        sample.push(resetGap ? 0 : gap, () => ({
          ts: new Date(performance.timeOrigin + now).toISOString(), gapMs: gap, frame: frame >>> 0, steps,
          scene: location(state, room, area, [x, y]), cpuMs: { simulation, draw, total },
          overlayCpuMs: { ...performanceOverlays.times() }, picture: picture(canvas.current),
        }));
        resetGap = false;
      }
      performanceOverlays.clear();
    };
    mod.ccall('WasmSetPerformanceLogging', null, ['number'], [1]);
    add({ kind: 'session-start', schemaVersion: 2, hidden: document.hidden, picture: picture(canvas.current) });
    void queue.flush();
    const timer = window.setInterval(() => { void queue.flush(); }, 2000);
    const stop = () => {
      if (closed) return;
      closed = true;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('pagehide', stop);
      delete mod.onPerformanceFrame;
      mod.ccall('WasmSetPerformanceLogging', null, ['number'], [0]);
      performanceOverlays.observe(false);
      sample.finish();
      add({ kind: 'session-end' });
      void queue.flush();
    };
    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('pagehide', stop);
    return stop;
  }, [status, enabled, profileId, canvas]);
};

export { usePerformanceLog };
