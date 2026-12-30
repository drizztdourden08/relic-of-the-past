/* @layer bridge-wasm @kind types */
type Bed = 'outside' | 'inside';

interface BedNodes {
  source: AudioBufferSourceNode;
  gain: GainNode;
}

interface RainVolumes {
  ambient: number;
  effects: number;
}

interface RainNodes {
  context: AudioContext;
  beds: Record<Bed, BedNodes | null>;
}

interface RainSound {
  follow: (volumes: RainVolumes) => void;
  stop: () => void;
}

export type { Bed, BedNodes, RainNodes, RainSound, RainVolumes };
