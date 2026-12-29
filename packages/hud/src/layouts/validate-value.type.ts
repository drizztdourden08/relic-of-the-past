/* @layer shared-hud @kind types */
interface ValueContext {
  insideRepeat?: boolean;
  extraNames?: readonly string[];
  texts?: readonly string[];
  choices?: readonly string[];
}

export type { ValueContext };
