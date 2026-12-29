/* @layer renderer-app @kind constants */
const MIN_SECRET_LENGTH = 3;

const LOG_SECRET_PATTERNS: readonly RegExp[] = [
  /(?<=\[AP\] ).+$/,
  /(?<=\[Online\] DeathLink: ).+$/,
  /(?<=\bConnected as ).+(?= \(slot \d)/,
  /(?<=\breconnecting to \S+ as ).+$/,
  /(?<=\bReceived: .+ from ).+$/,
  /(?<=\breceived item \d+ from ).+(?=, skipped)/,
  /(?<=\bslot data of ).+?(?= on )/,
  /(?<=\bfor slot ).+(?= from its slot data)/,
  /(?<=\bas slot ).+$/,
  /(?<=\blobby ")[^"]+(?=")/gi,
  /(?<=\bmanual save ")[^"]+(?=")/gi,
  /(?<=\bsave named ")[^"]+(?=")/gi,
  /(?<=\[LoadState\] ")[^"]+(?=" not loaded)/,
  /(?<=\bAvailable: ).+$/,
  /(?<=\bseed )(?=[^\s,)]*\d)[^\s,)]+/gi,
  /\b(?:wss?|https?):\/\/[^\s,;)"']+/gi,
  /\b(?:localhost|(?:\d{1,3}\.){3}\d{1,3}|(?:[a-z0-9-]+\.)+[a-z]{2,}):\d{2,5}\b/gi,
];

const SPHERE_COUNT = /, \d+ spheres/;

export { LOG_SECRET_PATTERNS, MIN_SECRET_LENGTH, SPHERE_COUNT };
