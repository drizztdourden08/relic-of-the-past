/* @layer bridge-wasm @kind types */
interface DeathMagicFrame {
  linkX: number;
  linkY: number;
  centerX: number;
  centerY: number;
  time: number;
  zoom: number;
  strength: number;
  stage: number;
  menu: boolean;
  hosted: boolean;
  capture: boolean;
}

interface EdgeGlowRenderer {
  render(gameCanvas: HTMLCanvasElement, time: number, cleanFrame?: { data: Uint8Array; width: number; height: number } | null, death?: DeathMagicFrame | null): void;
  resize(width: number, height: number): void;
  setEnabled(enabled: boolean): void;
  isEnabled(): boolean;
  hasGlow(): boolean;
  setBlackBounds(left: number, right: number, bottom: number, top: number): void;
  setMaxBounds(left: number, right: number, bottom: number, top: number): void;
  setEffectOpacity(opacity: number): void;
  setPixelateParams(size: number, divisor: number, exponent: number): void;
  dispose(): void;
}

interface EdgeGlowOptions {
  blurRadius?: number;
  glowIntensity?: number;
  noiseSpeed?: number;
  noiseScale?: number;
  blurPasses?: number;
}

export type { DeathMagicFrame, EdgeGlowRenderer, EdgeGlowOptions };
