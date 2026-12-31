/* @layer bridge-wasm @kind logic */
import type { LandBuilder, LandOrder } from '../../land-builder';
import type { AskedLands, LivePlace } from './live-scene.type';
import { madePlace } from './made-place';

const createAskedLands = (builder: LandBuilder): AskedLands => {
  const now: { orders: readonly LandOrder[] } = { orders: [] };
  return {
    has: (area) => now.orders.some((order) => order.area === area),
    hasRoom: () => now.orders.length < builder.atOnce(),
    ask: (order) => { now.orders = [...now.orders.filter(({ area }) => area !== order.area), order]; },
    clear: () => { now.orders = []; },
    built: (isAnew) => {
      const places = now.orders.map((order): LivePlace | null => madePlace(builder, order, isAnew(order.area)));
      now.orders = now.orders.filter((_, at) => !places[at]);
      return places.filter((place) => place !== null);
    },
  };
};

export { createAskedLands };
