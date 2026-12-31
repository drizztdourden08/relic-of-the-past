/* @layer renderer-appshell @kind types */

declare global {
  interface Window {
    __onPlayTogether?: (() => void) | null;
    __mayAskHowToPlay?: (() => boolean) | null;
  }
}

export {};
