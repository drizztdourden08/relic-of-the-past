/* @layer bridge-wasm @kind logic */
const createNames = () => {
  const names = new Map<string, string>();

  return {
    meet: (id: string, name: string): void => {
      for (const [known, taken] of names) if (taken === name) names.delete(known);
      names.set(id, name);
    },
    drop: (id: string): string | undefined => {
      const name = names.get(id);
      names.delete(id);
      return name;
    },
    nameOf: (id: string): string | undefined => names.get(id),
    idOf: (name: string): string | undefined => [...names].find(([, taken]) => taken === name)?.[0],
  };
};

export { createNames };
