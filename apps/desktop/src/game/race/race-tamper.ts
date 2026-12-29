/* @layer renderer-lib @kind logic */
const changedProfiles = new Set<string>();

const raceTamper = {
  note: (profileId: string): void => { changedProfiles.add(profileId); },
  take: (profileId: string): boolean => changedProfiles.delete(profileId),
};

export { raceTamper };
