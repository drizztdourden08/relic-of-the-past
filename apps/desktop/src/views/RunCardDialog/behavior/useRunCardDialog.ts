/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import type { MouseEvent } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { runBuilds, splitRows } from '@rotp/run-record';
import type { RunRecord, SeedCardFacts } from '@rotp/run-record';
import { useBuildsText } from '@app/build-code';
import { splitLineOf } from '@app/game/split-text';
import { useStreamerMode } from '@app/hooks/useStreamerMode';
import { saveRunFile } from '@app/storage/run-files';
import { runCardWords } from '../RunCardDialog.constants';
import type { CardFace, CardNotice, RunCardDialogState } from '../RunCardDialog.type';
import { cardOf } from './card-of';
import { copyCardPicture } from './copy-card-picture';
import { copyCardText } from './copy-card-text';
import { seedOfRun } from './seed-of-run';
import { withoutSeed } from './without-seed';

const useRunCardDialog = (run: RunRecord | null, given: SeedCardFacts | null): RunCardDialogState => {
  const t = useT();
  const text = useText();
  const streaming = useStreamerMode();
  const [face, setFace] = useState<CardFace>('run');
  const [showSplits, setShowSplits] = useState(false);
  const [notice, setNotice] = useState<CardNotice>('none');
  const words = useMemo(() => runCardWords(t), [t]);
  const seed = useMemo(() => given ?? seedOfRun(run), [given, run]);
  const played = useMemo(() => (run === null ? [] : runBuilds(run)), [run]);
  const builds = useBuildsText(played);
  const card = useMemo(() => {
    const whole = cardOf({ run, seed, face, words, text, builds });
    return streaming && whole !== null ? withoutSeed(whole, words) : whole;
  }, [run, seed, face, words, text, builds, streaming]);
  const lines = useMemo(() => (run === null ? [] : splitRows(run, null).map((row) => splitLineOf(row, 'real', t))), [run, t]);
  const tell = useCallback((done: boolean) => setNotice(done ? 'copied' : 'failed'), []);

  const handleFace = useCallback(() => {
    setNotice('none');
    setFace((shown) => (shown === 'run' ? 'seed' : 'run'));
  }, []);
  const handleSplits = useCallback(() => setShowSplits((shown) => !shown), []);
  const handleCopyPicture = useCallback((event: MouseEvent<HTMLElement>) => {
    if (card !== null) void copyCardPicture(card, event.currentTarget).then(tell);
  }, [card, tell]);
  const handleCopyText = useCallback(() => {
    if (card !== null) void copyCardText(card).then(tell);
  }, [card, tell]);
  const handleSave = useCallback(() => {
    if (run !== null) void saveRunFile(run);
  }, [run]);

  return {
    card, face, hasBothFaces: run !== null && seed !== null, lines, showSplits, notice,
    handleFace, handleSplits, handleCopyPicture, handleCopyText, handleSave,
  };
};

export { useRunCardDialog };
