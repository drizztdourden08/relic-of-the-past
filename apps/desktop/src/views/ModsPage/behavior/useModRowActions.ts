/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { toast, useT, useText } from '@drizztdourden08/brock-react';
import type { ModRowButton, ModRowNote } from '@app/compounds/ModRow';
import { showSpritePacks } from '@app/mods/content/show-sprite-packs';
import { goBackMod } from '@app/mods/install/go-back-mod';
import { takeAwayMod } from '@app/mods/install/take-away-mod';
import { turnMod } from '@app/mods/install/turn-mod';
import { swapMods } from '@app/mods/order/swap-mods';
import { reasonText } from '@app/mods/text/reason-text';
import type { FoundModRowProps, RowTools } from '../ModsPage.type';
import type { RowNote } from './mod-list.type';

const actionOf = ({ id, t, onTake }: RowTools, { swapWith, showsSprites, offers }: RowNote): ModRowNote['action'] => {
  if (offers !== undefined) return { label: t('mods:offer.take'), run: () => onTake(offers) };
  if (showsSprites === true) return { label: t('mods:show-sprites'), run: showSpritePacks };
  return swapWith === undefined ? null : { label: t('mods:swap'), run: () => void swapMods(id, swapWith) };
};

const useModRowActions = ({ mod: { id, manifest: { name } }, place, count, notes, earlier, onSwapNext, onTake }: FoundModRowProps) => {
  const t = useT();
  const text = useText();
  const [removing, setRemoving] = useState(false);

  const fail = useCallback((error: unknown): void => {
    toast(t('mods:install-failed', { name, reason: text(reasonText(error)) }), { variant: 'danger' });
  }, [name, t, text]);

  const buttons = useMemo((): ModRowButton[] => {
    const order: ModRowButton[] = place === null || count < 2 ? [] : [
      { id: 'up', label: t('mods:earlier'), icon: 'arrow-up', disabled: place === 1, run: () => onSwapNext(id, -1) },
      { id: 'down', label: t('mods:later'), icon: 'arrow-down', disabled: place === count, run: () => onSwapNext(id, 1) },
    ];
    const versions = earlier.map(({ version }): ModRowButton => ({ id: version, label: t('mods:back-to', { version }), icon: 'history', run: () => { goBackMod(id, version).catch(fail); } }));
    return [...order, ...versions, { id: 'remove', label: t('mods:remove'), icon: 'trash-2', run: () => setRemoving(true) }];
  }, [count, earlier, fail, id, onSwapNext, place, t]);

  const shownNotes = useMemo(() => notes.map((note) => ({ tone: note.tone, text: note.text, asks: note.asks === true, action: actionOf({ id, t, onTake }, note) })), [id, notes, onTake, t]);

  const turn = useCallback((next: boolean) => void turnMod(id, next), [id]);
  const stay = useCallback(() => setRemoving(false), []);
  const remove = useCallback((keepData: boolean) => {
    setRemoving(false);
    takeAwayMod(id, keepData).catch(fail);
  }, [fail, id]);

  return { turn, notes: shownNotes, buttons, removing, remove, stay };
};

export { useModRowActions };
