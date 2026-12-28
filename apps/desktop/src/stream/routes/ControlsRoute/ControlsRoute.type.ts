/* @layer renderer-app @kind types */
interface PadKeysProps {
  className: string;
  keys: readonly string[];
  pressed: ReadonlySet<string>;
}

export type { PadKeysProps };
