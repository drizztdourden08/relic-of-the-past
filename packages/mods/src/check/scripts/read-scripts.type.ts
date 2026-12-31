/* @layer packages @kind types */
type ScriptKind = 'app' | 'page';

interface ReadScript {
  file: string;
  kind: ScriptKind;
  code: string;
}

export type { ReadScript, ScriptKind };
