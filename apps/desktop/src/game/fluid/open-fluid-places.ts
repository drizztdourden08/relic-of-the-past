/* @layer bridge-wasm @kind logic */
import { createFlight, createFloorBelow, createLandPictures, createPlaces, createSeamMist, openSecondCore } from '@rotp/game-core';
import type { EmscriptenModule, TrueCore } from '@rotp/game-core';
import { borderSpots } from '@rotp/game-data';
import { log } from '../../log-bus';
import { isMobileHost } from '../../platform/is-mobile-host';
import { precompiledCore } from '../wasm-warmup';
import { COPIES, FRAME_MS } from './fluid.constants';

const trueCoreOf = (module: EmscriptenModule): TrueCore => ({
  call: (name, ...args) => module.ccall(name, 'number', args.map(() => 'number'), args),
  bytes: () => module.HEAPU8,
});

const spotsOf = (isDarkWorld: boolean): { x: number; y: number; width: number; height: number }[] =>
  borderSpots(isDarkWorld).map(({ rect: [x, y, width, height] }) => ({ x, y, width, height }));

const opening: { of: EmscriptenModule | null } = { of: null };

const openFluidPlaces = async (module: EmscriptenModule, parts: number): Promise<void> => {
  if (parts === 0 || opening.of === module) return;
  opening.of = module;
  try {
    const compiled = await precompiledCore(), { live, mostScreens } = isMobileHost() ? COPIES.small : COPIES.full;
    const [painter, ...seconds] = await Promise.all(Array.from({ length: live + 1 }, () => openSecondCore(compiled)));
    if (painter === undefined || opening.of !== module) return;
    const core = trueCoreOf(module), flags = (): number => core.call('WasmGetPpuRenderFlags');
    const pictures = createLandPictures({ core, second: painter, flags, mostScreens });
    const below = createFloorBelow({ core, second: painter, flags });
    const flight = createFlight({ core, spots: spotsOf });
    const places = createPlaces({ core, seconds, pictures, below, isOpen: () => true, flags, flight }), mist = createSeamMist((right, down) => { core.call('WasmSeamMistDrift', right, down); });
    module.fluidHost = {
      ...places,
      beforePicture: () => {
        mist.step(core.call('WasmGetFramesRun') * FRAME_MS);
        places.beforePicture();
      },
    };
    log.wasm(`Fluid world: ${live} sleeping copies of the core stand by`);
  } catch (err) {
    opening.of = null;
    log.error(`Fluid world: the sleeping copies did not start (${err instanceof Error ? err.message : err})`);
  }
};

export { openFluidPlaces };
