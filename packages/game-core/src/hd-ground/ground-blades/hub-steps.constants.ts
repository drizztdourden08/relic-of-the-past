/* @layer bridge-wasm @kind constants */
const HUB_SIDE = 16;
const HUB_STEPS = 4;
const HUB_PART = { none: 0, outline: 1, spike: 2, rim: 3, face: 4, bolt: 5 } as const;
const HUB_WAYS = 16;
const HUB_SPIKES = 8;
const HUB = { reach: 9, body: 5.1, rim: 3.7, bolt: 1.35, root: 4, wide: 1.8, tip: 0.35, least: 0.4 } as const;
const HUB_SAMPLES = 5;
const HUB_MIDDLE = HUB_SIDE / 2;
const SPIKE_TURN = Math.PI * 2 / HUB_SPIKES;
const STEP_TURN = SPIKE_TURN / HUB_STEPS;
const HUB_RIM_PX = 2;
const HUB_BOX = HUB_SIDE + HUB_RIM_PX * 2;

export { HUB, HUB_BOX, HUB_MIDDLE, HUB_PART, HUB_RIM_PX, HUB_SAMPLES, HUB_SIDE, HUB_STEPS, HUB_WAYS, SPIKE_TURN, STEP_TURN };
