/* @layer renderer-hud @kind logic */
const dotsOf = (px: number): number => Math.max(1, Math.round(px * window.devicePixelRatio));

export { dotsOf };
