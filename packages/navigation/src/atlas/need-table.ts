/* @layer bridge-wasm @kind logic */
interface NeedTable {
  numberOf: (names: readonly string[]) => number;
  names: readonly string[];
}

const needTable = (): NeedTable => {
  const names = [''];
  const numbers = new Map([['', 0]]);
  return {
    names,
    numberOf: (list) => {
      const name = list.join('+');
      const known = numbers.get(name);
      if (known !== undefined) return known;
      names.push(name);
      numbers.set(name, names.length - 1);
      return names.length - 1;
    },
  };
};

export { needTable };
export type { NeedTable };
