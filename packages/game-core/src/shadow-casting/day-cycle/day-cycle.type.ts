/* @layer bridge-wasm @kind types */
interface SkyPlace {
  direction: number;
  rayDirection: number;
  elevation: number;
  share: number;
}

interface SkyWay { isDay: boolean; way: number }

export type { SkyPlace, SkyWay };
