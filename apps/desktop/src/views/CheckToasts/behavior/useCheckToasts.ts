/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useRef, useState } from 'react';
import { getCheck, chestSwapOf } from '@rotp/game-data';
import type { CheckId, CheckRecord, ItemId } from '@rotp/game-data';
import { getCompletedChecks, onChecksRetaken, onCompletedChecksChanged, onItemReceived } from '@app/game';
import { isToastQuiet } from '@app/game/play-quiet';
import { LOAD_QUIET_MS, MAX_BURST, MAX_WAITING, MOMENT_MS, RECEIPT_WINDOW_MS } from '../CheckToasts.constants';
import type { CheckToastEntry } from '../CheckToasts.type';
import { mayAnnounce } from './may-announce';
import { useFiredNotices } from './useFiredNotices';
import { withFoundCheck } from './with-found-check';

const useCheckToasts = (enabled: boolean) => {
  const [entries, setEntries] = useState<CheckToastEntry[]>([]);
  const known = useRef<Set<CheckId>>(new Set(getCompletedChecks()));
  const reported = useRef<Set<string>>(new Set());
  const serial = useRef(0);
  const lastShown = useRef<Map<CheckId, number>>(new Map());
  const lastReceipt = useRef<{ itemId: ItemId; at: number } | null>(null);

  useEffect(() => onItemReceived((itemId) => { lastReceipt.current = { itemId, at: Date.now() }; }), []);

  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  const show = useCallback((rows: readonly CheckRecord[], quietMs: number) => {
    if (!enabledRef.current || rows.length === 0 || rows.length > MAX_BURST || isToastQuiet(quietMs)) return;
    const at = Date.now();
    const paidBy = (check: CheckRecord): ItemId | undefined => {
      const swap = chestSwapOf(check);
      const receipt = lastReceipt.current;
      if (!swap || !receipt || at - receipt.at > RECEIPT_WINDOW_MS) return undefined;
      return receipt.itemId === swap.primary || receipt.itemId === swap.standIn ? receipt.itemId : undefined;
    };
    const isRepeat = ({ id }: CheckRecord): boolean => at - (lastShown.current.get(id) ?? 0) < MOMENT_MS;
    const fresh = rows.filter((check) => mayAnnounce(check) && !isRepeat(check));
    for (const { id } of fresh) lastShown.current.set(id, at);
    const found = fresh.map((check) => ({ id: `check-toast-${serial.current++}`, check, paid: paidBy(check), at }));
    setEntries((prev) => found.reduce(withFoundCheck, prev).slice(-MAX_WAITING));
  }, []);

  useEffect(() => onCompletedChecksChanged((checks) => {
    const added = [...checks].filter((id) => !known.current.has(id) && !reported.current.has(id));
    known.current = new Set<CheckId>(isToastQuiet(LOAD_QUIET_MS) ? checks : [...known.current, ...checks]);
    show(added.map((id) => getCheck(id)), LOAD_QUIET_MS);
  }), [show]);

  useEffect(() => onChecksRetaken((checks) => {
    const again = checks.filter((id) => known.current.has(id) && !reported.current.has(id));
    show(again.map((id) => getCheck(id)), LOAD_QUIET_MS);
  }), [show]);

  useFiredNotices({ known, reported, show });

  const dismiss = useCallback((id: string) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  return { entries, dismiss };
};

export { useCheckToasts };
