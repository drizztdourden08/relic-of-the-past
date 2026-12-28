/* @layer site-kit @kind types */
type CardInk = 'text' | 'dim' | 'accent';

type CardFace = 'sans' | 'mono';

interface CardTextOp {
  text: string;
  x: number;
  y: number;
  room: number;
  size: number;
  ink: CardInk;
  face: CardFace;
  bold: boolean;
  end: boolean;
}

interface CardPicture {
  width: number;
  height: number;
  ops: CardTextOp[];
}

interface CardPalette {
  ground: string;
  border: string;
  text: string;
  dim: string;
  accent: string;
  sans: string;
  mono: string;
}

interface CardLine {
  left: string;
  right?: string;
  size: number;
  ink?: CardInk;
  rightInk?: CardInk;
  face?: CardFace;
  bold?: boolean;
}

export type { CardFace, CardInk, CardLine, CardPalette, CardPicture, CardTextOp };
