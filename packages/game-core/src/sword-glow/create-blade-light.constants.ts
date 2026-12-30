/* @layer bridge-wasm @kind constants */
const BLADE_KIND = { usual: 'blade', inTheDark: 'blade-in-the-dark' } as const;
const DARK_ROOM_SHARE = 0.45;
const SPOTS = [{ id: 'blade-tip', along: 0.85, share: 0.8 }, { id: 'blade-hilt', along: 0, share: 0.85 }] as const;
const LIGHT = { strength: 0.5, reach: 48, height: 12 } as const;
const RISE = { usual: { quickness: 5, share: 1 }, calm: { quickness: 1, share: 0.55 } } as const;
const SHINE_SHARE = 0.35;

export { BLADE_KIND, DARK_ROOM_SHARE, LIGHT, RISE, SHINE_SHARE, SPOTS };
