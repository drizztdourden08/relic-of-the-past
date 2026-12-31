/* @layer packages @kind logic */
const cell = (text: string): string => text.replaceAll('|', '\\|').replaceAll('\n', ' ');

const rowText = (cells: readonly string[]): string => `| ${cells.map(cell).join(' | ')} |`;

const tableText = (head: readonly string[], rows: readonly (readonly string[])[]): string =>
  [rowText(head), `|${head.map(() => '---').join('|')}|`, ...rows.map(rowText)].join('\n');

export { tableText };
