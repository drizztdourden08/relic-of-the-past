/* @layer renderer-components @kind logic */
const freeName = (stem: string, taken: readonly string[], join = '-'): string => {
  let name = stem;
  for (let number = 2; taken.includes(name); number += 1) name = `${stem}${join}${number}`;
  return name;
};

export { freeName };
