/* @layer packages @kind logic */
const packItems = (lines: readonly number[]): Uint8Array => Uint8Array.from(lines.flatMap((line) => [line & 0xff, line >> 8]));

export { packItems };
