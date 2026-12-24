/* @layer bridge-wasm @kind logic */
import { overworldRecord } from './overworld-record';

const screenLabel = (screen: number): string => {
  const record = overworldRecord(screen);
  const raw = `overworld:0x${screen.toString(16).padStart(2, '0')}`;
  return record ? `${raw} (${record.id}: ${record.name})` : raw;
};

export { screenLabel };
