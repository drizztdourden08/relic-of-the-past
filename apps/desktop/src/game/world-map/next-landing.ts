/* @layer renderer-lib @kind logic */
const nextLanding = (offered: readonly number[], landing: number, by: number): number => {
  const at = offered.indexOf(landing) + by;
  return offered.at(at >= offered.length ? 0 : at) ?? landing;
};

export { nextLanding };
