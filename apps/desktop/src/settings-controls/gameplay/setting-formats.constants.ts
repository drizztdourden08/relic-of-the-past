/* @layer renderer-app @kind constants */
const asMinutes = (seconds: number): string => (seconds >= 60 ? `${Math.floor(seconds / 60)}m` : `${seconds}s`);

const asCount = (value: number): string => String(value);

const asSeconds = (value: number): string => `${value}s`;

const asPercent = (value: number): string => `${value}%`;

export { asCount, asMinutes, asPercent, asSeconds };
