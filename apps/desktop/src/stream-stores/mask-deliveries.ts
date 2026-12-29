/* @layer renderer-lib @kind logic */
import type { DeliveryEntry } from '@app/game/delivery-queue';
import { DETAIL_SEPARATOR } from './stream-stores.constants';
import type { DeliveryRows } from './stream-stores.type';

const shownEntry = ({ id, message, source }: DeliveryEntry): object => ({
  id, message, source: source.split(DETAIL_SEPARATOR)[0] ?? source,
});

const maskDeliveries = ({ pending, delivering }: DeliveryRows): { pending: object[]; delivering: object | null } => ({
  pending: pending.map(shownEntry),
  delivering: delivering === null ? null : shownEntry(delivering),
});

export { maskDeliveries };
