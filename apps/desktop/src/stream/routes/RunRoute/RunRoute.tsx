/* @layer renderer-app @kind component */
import { useStreamStore } from '../../store/useStreamStore';
import { ClockedCard } from './sub-components/ClockedCard';

const RunRoute = () => {
  const card = useStreamStore((s) => s.slices.run?.card);
  const timer = useStreamStore((s) => s.slices.timer);
  if (!card || !timer) return null;
  return <ClockedCard card={card} timer={timer} />;
};

export { RunRoute };
