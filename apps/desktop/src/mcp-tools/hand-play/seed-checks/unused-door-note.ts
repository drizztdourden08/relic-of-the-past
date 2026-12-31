/* @layer renderer-app @kind logic */
const unusedDoorNote = (count: number): string =>
  `${count} moved ${count === 1 ? 'door' : 'doors'} within reach ${count === 1 ? 'was' : 'were'} never used`;

export { unusedDoorNote };
