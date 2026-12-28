/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import type { LocationKey } from '@rotp/randomizer';
import { firedLocations, onFiredLocation, onPickup } from '@app/game/randomizer-client';
import { LOAD_QUIET_MS } from '../CheckToasts.constants';
import { recordOfLocation } from './record-of-location';
import { recordsOfLocations } from './records-of-locations';
import type { FiredNoticesInput } from './useFiredNotices.type';

const useFiredNotices = ({ known, reported, show }: FiredNoticesInput): void => {
  const pending = useRef<LocationKey[]>([]);

  useEffect(() => {
    for (const record of recordsOfLocations([...firedLocations()])) reported.current.add(record.id);
    return onFiredLocation((location) => {
      const record = recordOfLocation(location);
      if (record === undefined || reported.current.has(record.id)) return;
      reported.current.add(record.id);
      if (known.current.has(record.id)) return;
      pending.current.push(location);
      if (pending.current.length > 1) return;
      queueMicrotask(() => {
        const rows = recordsOfLocations(pending.current);
        pending.current = [];
        show(rows, LOAD_QUIET_MS);
      });
    });
  }, [known, reported, show]);

  useEffect(() => onPickup((location) => {
    const record = recordOfLocation(location);
    if (record === undefined) return;
    reported.current.add(record.id);
    show([record], 0);
  }), [reported, show]);
};

export { useFiredNotices };
