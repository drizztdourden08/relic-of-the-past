/* @layer renderer-lib @kind hook */
import { useEffect } from 'react';
import { refreshSecondCartridge } from '@app/storage/roms-store';

const useSecondCartridgeRefresh = (): void => {
  useEffect(() => {
    void refreshSecondCartridge();
  }, []);
};

export { useSecondCartridgeRefresh };
