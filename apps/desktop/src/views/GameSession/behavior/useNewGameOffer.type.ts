/* @layer renderer-appshell @kind types */

declare global {
  interface Window {
    __mayOfferNewGame?: (() => boolean) | null;
    __onKeepFinishedGame?: (() => void) | null;
  }
}

export {};
