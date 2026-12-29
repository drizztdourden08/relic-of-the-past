/* @layer shared-config @kind constants */
const SCENE_ID_SHAPE = /^[a-z0-9]{4,16}$/;

const SCENE_LIMITS = { scenes: 32, boxes: 32, label: 64, minSide: 16, maxSide: 7680 } as const;

export { SCENE_ID_SHAPE, SCENE_LIMITS };
