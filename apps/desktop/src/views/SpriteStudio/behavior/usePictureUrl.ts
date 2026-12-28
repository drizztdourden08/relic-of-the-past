/* @layer renderer-hooks @kind logic */
import { useEffect, useState } from 'react';

const usePictureUrl = (bytes: Uint8Array): string | undefined => {
  const [url, setUrl] = useState<string>();

  useEffect(() => {
    const made = URL.createObjectURL(new Blob([Uint8Array.from(bytes)], { type: 'image/png' }));
    setUrl(made);
    return () => URL.revokeObjectURL(made);
  }, [bytes]);

  return url;
};

export { usePictureUrl };
