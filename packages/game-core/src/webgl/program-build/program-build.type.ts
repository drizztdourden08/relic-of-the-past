/* @layer bridge-wasm @kind types */
interface ProgramPlan {
  gl: WebGLRenderingContext;
  vert: string;
  frag: string;
  label: string;
}

interface BuildJob extends ProgramPlan {
  program: WebGLProgram;
  shaders: readonly WebGLShader[];
  startedAt: number;
  isLater: boolean;
}

interface BuildRecord {
  programs: number;
  failed: number;
  slowestMs: number;
  faults: string[];
}

interface LaterBuild<T> {
  made: T;
  isReady: () => boolean;
}

type BuildState = 'building' | 'ready' | 'failed';

export type { BuildJob, BuildRecord, BuildState, LaterBuild, ProgramPlan };
