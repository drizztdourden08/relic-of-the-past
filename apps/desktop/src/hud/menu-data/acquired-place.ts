/* @layer renderer-hud @kind logic */
const acquiredPlace = (acquired: readonly string[], id: string): number => {
  const at = acquired.indexOf(id);
  return (at === -1 ? acquired.length : at) + 1;
};

export { acquiredPlace };
