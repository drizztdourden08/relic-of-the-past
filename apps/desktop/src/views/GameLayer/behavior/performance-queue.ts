/* @layer renderer-components @kind logic */
const performanceQueue = (write: (records: readonly object[]) => Promise<{ success: boolean }>) => {
  const pending: object[] = [];
  let writing = false;
  let discarded = 0;
  const add = (record: object): void => {
    if (pending.length >= 128) {
      pending.shift();
      discarded++;
    }
    pending.push(record);
  };
  const flush = async (): Promise<void> => {
    if (writing) return;
    writing = true;
    try {
      while (pending.length) {
        const lost = discarded;
        const records = pending.splice(0, 32);
        if (lost) records[0] = { ...records[0], discardedRecords: lost };
        const ok = await write(records).then(result => result.success).catch(() => false);
        if (!ok) {
          const space = 128 - pending.length;
          const kept = records.slice(0, space);
          pending.unshift(...kept);
          discarded += records.length - kept.length;
          break;
        }
        discarded -= lost;
      }
    } finally {
      writing = false;
    }
  };
  return { add, flush };
};

export { performanceQueue };
