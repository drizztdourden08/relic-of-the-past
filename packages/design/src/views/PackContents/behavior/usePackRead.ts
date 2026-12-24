/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import type { PackSource } from '../../../packs/pack-source.type';
import type { PackRead } from '../PackContents.type';

const usePackRead = <T,>(source: PackSource, read: (source: PackSource) => Promise<T>): PackRead<T> => {
  const [state, setState] = useState<PackRead<T>>({ data: null, failure: null, loading: true });

  useEffect(() => {
    let live = true;
    setState({ data: null, failure: null, loading: true });
    read(source).then(
      (data) => { if (live) setState({ data, failure: null, loading: false }); },
      (cause: unknown) => {
        if (!live) return;
        setState({ data: null, failure: { cause }, loading: false });
      },
    );
    return () => { live = false; };
  }, [source, read]);

  return state;
};

export { usePackRead };
