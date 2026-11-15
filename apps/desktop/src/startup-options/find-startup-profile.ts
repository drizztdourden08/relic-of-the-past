/* @layer renderer-lib @kind logic */
const sameName = (a: string, b: string): boolean => a.trim().toLowerCase() === b.trim().toLowerCase();

const findStartupProfile = <P extends { id: string; name: string }>(profiles: readonly P[], ref: string): P | null =>
  profiles.find((profile) => sameName(profile.name, ref)) ?? profiles.find((profile) => profile.id === ref.trim()) ?? null;

export { findStartupProfile };
