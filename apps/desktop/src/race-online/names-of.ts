/* @layer renderer-lib @kind logic */
const namesOf = (players: string): string[] => [...new Set(players.split(/[,;\n]/).map((name) => name.trim()).filter((name) => name !== ''))];

export { namesOf };
