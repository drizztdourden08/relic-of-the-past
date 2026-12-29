/* @layer renderer-stores @kind types */
interface SpriteAvailabilityState {
  romFile: string | null;
  available: boolean;
  pending: boolean;
  revision: number;
}

interface SpriteAvailabilityStore extends SpriteAvailabilityState {
  setAvailability: (romFile: string, available: boolean) => void;
  setPending: (pending: boolean) => void;
  noteSpritesRewritten: () => void;
}

export type { SpriteAvailabilityStore };
