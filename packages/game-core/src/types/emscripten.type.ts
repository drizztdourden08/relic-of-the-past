/* @layer bridge-wasm @kind types */
import type { FluidHost } from '../fluid/places';

interface EmscriptenFS {
  writeFile(path: string, data: Uint8Array | string): void;
  mkdir(path: string): void;
  readdir(path: string): string[];
  readFile(path: string): Uint8Array;
  analyzePath(path: string): { exists: boolean };
  unlink(path: string): void;
}

type PerformanceFrame = [
  now: number, gap: number, simulation: number, draw: number, total: number,
  frame: number, steps: number, state: number, room: number, area: number, x: number, y: number,
];

interface EmscriptenModule {
  FS: EmscriptenFS;
  HEAPU8: Uint8Array;
  fluidHost?: FluidHost;
  onPerformanceFrame?: (...frame: PerformanceFrame) => void;
  onModHook?: (hook: number, value: number, about: number) => number;
  onModRoomGone?: (room: number) => void;
  ccall(ident: string, returnType: 'number', argTypes: string[], args: unknown[]): number;
  ccall(ident: string, returnType: 'string', argTypes: string[], args: unknown[]): string;
  ccall(ident: string, returnType: string | null, argTypes: string[], args: unknown[]): unknown;
}

export type { EmscriptenFS, EmscriptenModule };
