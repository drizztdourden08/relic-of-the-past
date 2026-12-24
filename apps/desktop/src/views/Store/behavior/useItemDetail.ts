/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import type { ItemResponse } from '@rotp/hub-contracts';
import { hookshopReads } from '@app/hookshop-reads';

const useItemDetail = (itemId: string | null, signedIn: boolean) => {
  const text = useText();
  const [detail, setDetail] = useState<ItemResponse | null>(null);
  const [error, setError] = useState<Text | null>(null);

  useEffect(() => {
    setDetail(null);
    setError(null);
    if (!itemId || !signedIn) return undefined;
    let current = true;
    void hookshopReads.item(itemId).then((result) => {
      if (!current) return;
      if (result.ok) setDetail(result.data);
      else setError(result.error);
    });
    return () => { current = false; };
  }, [itemId, signedIn]);

  return { detail, detailError: error === null ? null : text(error) };
};

export { useItemDetail };
