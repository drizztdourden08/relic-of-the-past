/* @layer bridge-wasm @kind types */
interface SeenEventHandlers {
  onSeen: (fireId: number, look: number) => void;
  onSaid: (messageId: number) => void;
}

export type { SeenEventHandlers };
