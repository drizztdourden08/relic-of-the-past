/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';

const usePackUsers = () => {
  const profiles = useProfilesStore((s) => s.profiles);
  return useCallback(
    (packId: string): string[] => profiles.filter((one) => one.namePacks?.includes(packId)).map((one) => one.name),
    [profiles],
  );
};

export { usePackUsers };
