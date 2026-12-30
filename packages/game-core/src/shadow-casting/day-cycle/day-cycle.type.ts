/* @layer bridge-wasm @kind types */
interface SkyPlace {
  direction: number;
  elevation: number;
  share: number;
}

interface SkyWay { isDay: boolean; way: number }

export type { SkyPlace, SkyWay };
