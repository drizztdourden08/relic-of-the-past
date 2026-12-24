/* @layer shared-game @kind data */

/** Cyrillic letters a Latin font already draws, each with the letter that has the same shape. */
const CYRILLIC_TWINS: ReadonlyMap<string, string> = new Map([
  ['А', 'A'], ['В', 'B'], ['Е', 'E'], ['Ё', 'Ë'], ['І', 'I'], ['Ї', 'Ï'], ['Ј', 'J'], ['К', 'K'], ['М', 'M'], ['Н', 'H'],
  ['О', 'O'], ['Р', 'P'], ['С', 'C'], ['Ѕ', 'S'], ['Т', 'T'], ['Х', 'X'],
  ['а', 'a'], ['е', 'e'], ['ё', 'ë'], ['і', 'i'], ['ї', 'ï'], ['ј', 'j'], ['к', 'ĸ'], ['о', 'o'], ['р', 'p'], ['с', 'c'],
  ['ѕ', 's'], ['у', 'y'], ['х', 'x'],
]);

export { CYRILLIC_TWINS };
