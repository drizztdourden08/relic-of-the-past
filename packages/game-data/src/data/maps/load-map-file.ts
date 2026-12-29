/* @layer shared-game-data @kind logic */
const loadMapFile = async <T>(files: Record<string, () => Promise<T>>, name: string): Promise<T> => {
  const load = Object.entries(files).find(([path]) => path.endsWith(`/${name}.json`))?.[1];
  if (!load) throw new Error(`There is no map called ${name}`);
  return load();
};

export { loadMapFile };
