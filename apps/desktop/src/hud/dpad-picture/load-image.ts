/* @layer renderer-lib @kind logic */
import { SVG_FILE } from './load-image.constants';

const readable = async (src: string): Promise<string> => {
  if (!SVG_FILE.test(src)) return src;
  const answer = await fetch(new URL(src, window.location.href).href);
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(await answer.text())}`;
};

const loadImage = async (src: string): Promise<HTMLImageElement> => {
  const from = await readable(src);
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`no picture at ${src}`));
    image.src = from;
  });
};

export { loadImage };
