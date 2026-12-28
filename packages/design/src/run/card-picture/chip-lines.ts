/* @layer site-kit @kind logic */
import { CHIP_LINE_UNITS, WIDE_LETTERS } from './card-picture.constants';

const unitsOf = (text: string): number => text.length + (text.match(WIDE_LETTERS)?.length ?? 0);

const chipLines = (chips: readonly string[]): string[] =>
  chips.reduce<string[]>((lines, chip) => {
    const last = lines.at(-1);
    if (last === undefined) return [chip];
    const joined = `${last}, ${chip}`;
    return unitsOf(joined) > CHIP_LINE_UNITS ? [...lines, chip] : [...lines.slice(0, -1), joined];
  }, []);

export { chipLines };
