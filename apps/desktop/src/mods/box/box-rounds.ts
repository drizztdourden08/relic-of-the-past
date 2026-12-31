/* @layer renderer-app @kind logic */
const rounds = new Map<string, number>();

const boxRounds = {
  next: (modId: string): void => { rounds.set(modId, boxRounds.of(modId) + 1); },
  of: (modId: string): number => rounds.get(modId) ?? 0,
};

export { boxRounds };
