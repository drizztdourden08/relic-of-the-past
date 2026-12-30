/* @layer bridge-wasm @kind logic */
import { arenaNameOf } from '@app/game/record-text/arena-names';
import { gameI18n, inGameLanguage } from '@app/shell/game-locale';
import type { ReceiptLanguage, RecordNameOf } from '@rotp/randomizer';

const arenaNameIn = (language: ReceiptLanguage): RecordNameOf => (id) =>
  (gameI18n.locale === language ? inGameLanguage(() => arenaNameOf(id)) : undefined);

export { arenaNameIn };
