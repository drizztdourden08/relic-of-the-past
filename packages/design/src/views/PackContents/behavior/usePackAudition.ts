/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useRef, useState } from 'react';
import { startFileAudition, stopFileAudition } from '../../../packs/music/behavior/file-audition';
import type { Audition } from '../../../packs/music/behavior/file-audition';
import { PackReadError } from '../../../packs/pack-read-error';
import { previewBytes } from './preview-bytes';
import type { MusicPack } from '../PackContents.type';
import type { PackSource } from '../../../packs/pack-source.type';

const withinPreview = (audition: Audition): Audition => (
  audition.loopSeconds !== null && audition.loopSeconds >= audition.durationSeconds
    ? { ...audition, loopSeconds: null }
    : audition
);

const usePackAudition = (source: PackSource, pack: MusicPack | null) => {
  const [playing, setPlaying] = useState<string | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const [audition, setAudition] = useState<Audition | null>(null);
  const [failures, setFailures] = useState<ReadonlyMap<string, unknown>>(new Map());
  const latestPress = useRef(0);

  const stop = useCallback(() => {
    latestPress.current += 1;
    stopFileAudition();
    setPlaying(null);
    setAudition(null);
  }, []);

  useEffect(() => stop, [source, stop]);

  const play = useCallback(async (fileName: string, press: number) => {
    const entry = pack?.entries.get(fileName);
    if (!entry) throw new PackReadError('file-missing');
    const bytes = await previewBytes(source, entry);
    if (latestPress.current !== press) return;
    const started = await startFileAudition(fileName, bytes, () => {
      if (latestPress.current === press) { setPlaying(null); setAudition(null); }
    });
    if (latestPress.current !== press) { started.stop(); return; }
    setPlaying(fileName);
    setAudition(withinPreview(started));
  }, [source, pack]);

  const toggle = useCallback((fileName: string) => {
    if (playing === fileName) { stop(); return; }
    stop();
    const press = latestPress.current;
    setLoading(fileName);
    setFailures((known) => {
      if (!known.has(fileName)) return known;
      const next = new Map(known);
      next.delete(fileName);
      return next;
    });
    play(fileName, press).catch((cause: unknown) => {
      setFailures((known) => new Map(known).set(fileName, cause));
    }).finally(() => setLoading((name) => (name === fileName ? null : name)));
  }, [playing, stop, play]);

  return { playing, loading, audition, failures, toggle, stop };
};

export { usePackAudition };
