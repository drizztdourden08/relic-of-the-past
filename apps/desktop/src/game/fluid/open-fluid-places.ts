/* @layer bridge-wasm @kind logic */
import { createFlight, createFloorBelow, createLandPictures, createPlaces, landLimits, openSecondCore } from '@rotp/game-core';
import type { EmscriptenModule, TrueCore } from '@rotp/game-core';
import { borderSpots } from '@rotp/game-data';
import { log } from '../../log-bus';
import { isMobileHost } from '../../platform/is-mobile-host';
import { precompiledCore } from '../wasm-warmup';
import { CLOSED_BORDERS } from './fluid-borders.constants';
import { COPIES } from './fluid.constants';

const trueCoreOf = (module: EmscriptenModule): TrueCore => ({
  call: (name, ...args) => module.ccall(name, 'number', args.map(() => 'number'), args),
  bytes: () => module.HEAPU8,
});

const spotsOf = (isDarkWorld: boolean): { x: number; y: number; width: number; height: number }[] =>
  borderSpots(isDarkWorld).map(({ rect: [x, y, width, height] }) => ({ x, y, width, height }));

const isOpen = (from: number, to: number): boolean => !CLOSED_BORDERS.has((Math.min(from, to) << 8) | Math.max(from, to));

const opening: { of: EmscriptenModule | null } = { of: null };

const openFluidPlaces = async (module: EmscriptenModule, parts: number): Promise<void> => {
  if (parts === 0 || opening.of === module) return;
  opening.of = module;
  try {
    const core = trueCoreOf(module);
    core.call('WasmFluidCloseBorder', -1, 0, 0);
    for (const pair of CLOSED_BORDERS) core.call('WasmFluidCloseBorder', pair >> 8, pair & 0xff, (pair & 0x40) !== 0 ? 1 : 0);
    const compiled = await precompiledCore(), { live, mostScreens, land } = isMobileHost() ? COPIES.small : COPIES.full;
    Object.assign(landLimits, land);
    const [painter, ...seconds] = await Promise.all(Array.from({ length: live + 1 }, () => openSecondCore(compiled)));
    if (painter === undefined || opening.of !== module) return;
    const flags = (): number => core.call('WasmGetPpuRenderFlags');
    const pictures = createLandPictures({ core, second: painter, flags, mostScreens });
    const below = createFloorBelow({ core, second: painter, flags });
    const flight = createFlight({ core, spots: spotsOf });
    module.fluidHost = createPlaces({ core, seconds, pictures, below, isOpen, flags, flight });
    log.wasm(`Fluid world: ${live} sleeping copies of the core stand by`);
  } catch (err) {
    opening.of = null;
    log.error(`Fluid world: the sleeping copies did not start (${err instanceof Error ? err.message : err})`);
  }
};

export { openFluidPlaces };
