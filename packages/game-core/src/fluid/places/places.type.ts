/* @layer bridge-wasm @kind type */
import type { SecondCore } from '../second-core';

type Rect = { x: number; y: number; width: number; height: number };

type TrueCore = { call: (name: string, ...args: number[]) => number; bytes: () => Uint8Array };

type PictureNow = { parts: number; place: number; rect: Rect; viewX: number; viewY: number; frame: number; isBusy: boolean; isCovered: boolean; story: number; shown: number; cloud: number; flightAt: number; linkX: number; linkY: number };

type Sleeper = {
  core: SecondCore;
  place: number | null;
  pixels: number;
  frame: number;
  usedAt: number;
};

type FluidHost = { leaving: (place: number) => void; arrived: (place: number, x: number, y: number) => void; beforePicture: () => void; forget: () => void; way: (...ask: number[]) => number; choice: (...ask: number[]) => void };

type Left = { sleeper: Sleeper; from: Rect };

type Cover = Left & { x: number; y: number };

type Frame = { under: number; isLit: boolean };

export type { Cover, FluidHost, Frame, Left, PictureNow, Rect, Sleeper, TrueCore };
