/* @layer renderer-lib @kind logic */
const usedServers = (profiles: readonly Profile[]): string[] =>
  [...new Set(profiles.flatMap(({ raceLobby }) => (raceLobby === undefined ? [] : [raceLobby.server])))];

export { usedServers };
