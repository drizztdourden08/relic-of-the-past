/* @layer renderer-components @kind hook */
import { useT } from '@drizztdourden08/brock-react';
import type { NamePackSummary } from '@rotp/languages';
import { removeNamesPack } from '@app/storage/names-packs-store';
import { usePackRemoval } from '../pack-removal/usePackRemoval';
import type { PackRemovalBase } from '../pack-removal/pack-removal.type';

type NamesPackDeleteParams = PackRemovalBase & { packs: NamePackSummary[] };

const useNamesPackDelete = ({ packs, ...params }: NamesPackDeleteParams) => {
  const t = useT();
  const promptFor = (id: string) => ({
    title: t('data-manager:names-packs.delete-title'),
    message: t('data-manager:names-packs.delete-message', { name: packs.find((pack) => pack.id === id)?.title ?? id }),
  });
  return usePackRemoval({ ...params, promptFor, deleteItem: removeNamesPack });
};

export { useNamesPackDelete };
