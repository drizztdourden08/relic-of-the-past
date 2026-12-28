/* @layer renderer-hooks @kind hook */
import { useCallback } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { toast } from '@drizztdourden08/tessera/composites';
import { spriteErrorText } from '@app/storage/sprite-packs-store';
import { SPRITE_TOAST_MS } from '../sprite-pack-host.constants';

const useStudioTask = () => {
  const text = useText();

  return useCallback(async <T>(work: () => Promise<T>, otherwise: T): Promise<T> => {
    try {
      return await work();
    } catch (err) {
      toast({ message: text(spriteErrorText(err)), variant: 'danger', duration: SPRITE_TOAST_MS });
      return otherwise;
    }
  }, [text]);
};

export { useStudioTask };
