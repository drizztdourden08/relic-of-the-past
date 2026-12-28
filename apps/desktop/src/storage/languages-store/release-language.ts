/* @layer renderer-lib @kind logic */
import { listProfiles, updateProfile } from '../profile-store';

const releaseLanguage = async (setId: string): Promise<void> => {
  const users = (await listProfiles()).filter(({ language }) => language === setId);
  for (const { id } of users) await updateProfile(id, { language: null });
};

export { releaseLanguage };
