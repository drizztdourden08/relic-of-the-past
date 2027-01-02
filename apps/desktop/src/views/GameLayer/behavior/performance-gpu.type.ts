/* @layer renderer-components @kind types */
interface GpuTimer {
  gl: WebGL2RenderingContext;
  current: WebGLQuery | null;
  asked: WebGLQuery[];
  spare: WebGLQuery[];
}

interface GpuTime {
  frames: number;
  sum: number;
  most: number;
}

interface GpuShare {
  mean: number;
  most: number;
}

export type { GpuShare, GpuTime, GpuTimer };
