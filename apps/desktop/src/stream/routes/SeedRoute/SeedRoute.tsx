/* @layer renderer-app @kind component */
import { StreamCard } from '../../parts/StreamCard';
import { useStreamStore } from '../../store/useStreamStore';

const SeedRoute = () => {
  const card = useStreamStore((s) => s.slices.seed?.card);
  return card ? <StreamCard card={card} /> : null;
};

export { SeedRoute };
