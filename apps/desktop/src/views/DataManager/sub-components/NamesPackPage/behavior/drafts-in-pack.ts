/* @layer renderer-components @kind logic */
import { nameCatalog } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import { LABEL_CELL } from '../NamesPackPage.constants';
import type { PackCell, PackCellDrafts } from '../pack-cells.type';

const draftsInPack = ({ languages, declares }: NamePack, drafts: PackCellDrafts): PackCellDrafts => {
  const stays = ({ key, language }: PackCell): boolean => {
    const own = declares.some((one) => one.key === key);
    if (language === LABEL_CELL) return own;
    return languages.some((one) => one.key === language) && (own || Boolean(nameCatalog.find(key)));
  };
  return Object.fromEntries(Object.entries(drafts).filter(([, cell]) => stays(cell)));
};

export { draftsInPack };
