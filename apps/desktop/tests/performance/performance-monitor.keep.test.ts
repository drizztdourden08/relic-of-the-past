/* @layer tests @kind test */
import { describe, expect, it, vi } from 'vitest';
import { performanceWindow } from '../../src/views/GameLayer/behavior/performance-window';
import { performanceQueue } from '../../src/views/GameLayer/behavior/performance-queue';

describe('continuous gameplay performance recording', { tags: ['standard'] }, () => {
  it('records the room at the worst gap and excludes pause time on resuming', () => {
    const add = vi.fn<(record: object) => void>();
    const sample = performanceWindow(add);
    const tick = (gapMs: number, roomId: number) => sample.push(gapMs, () => ({ gapMs, roomId }));
    for (let i = 0; i < 58; i++) tick(16, 1);
    tick(25, 2);
    tick(80, 3);
    tick(17, 4);
    tick(0, 5);
    expect(add.mock.calls.map(([record]) => record)).toEqual([
      { kind: 'sample', samples: 60, slowFrames: 2, gapMs: 80, roomId: 3, p95Ms: 16, fps: 60000 / 1033 },
      { kind: 'frame-drop', slowFrames: 2, gapMs: 80, roomId: 3 },
      { kind: 'sample', samples: 1, slowFrames: 0, gapMs: 17, roomId: 4, p95Ms: 17, fps: 1000 / 17 },
    ]);
  });
  it('retries an unavailable writer and sends bounded batches in sequence', async () => {
    const write = vi.fn<(records: readonly object[]) => Promise<{ success: boolean }>>().mockResolvedValueOnce({ success: false }).mockResolvedValue({ success: true });
    const queue = performanceQueue(write);
    for (let i = 0; i < 48; i++) queue.add({ frame: i });
    await queue.flush();
    await queue.flush();
    expect(write.mock.calls.map(([records]) => records.length)).toEqual([32, 32, 16]);
    expect(write.mock.calls[2]?.[0][0]).toEqual({ frame: 32 });
  });
});
