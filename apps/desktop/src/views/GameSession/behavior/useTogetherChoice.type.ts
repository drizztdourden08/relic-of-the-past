/* @layer renderer-appshell @kind types */

declare global {
  interface Window { __onPlayTogether?: (() => void) | null }
}

export {};
