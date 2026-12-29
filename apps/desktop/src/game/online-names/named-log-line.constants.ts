/* @layer bridge-wasm @kind constants */
const ITEM_LINES: readonly RegExp[] = [
  /^(?<before>\[Online\] Received: )(?<item>.+?)(?<after> from .+)$/,
  /^(?<before>\[AP\] [^:]+? sent )(?<item>.+?)(?<after> to (?<owner>.+?) \(.+\))$/,
  /^(?<before>\[AP\] (?<owner>[^:]+?) found their )(?<item>.+)(?<after> \(.+\))$/,
];

export { ITEM_LINES };
