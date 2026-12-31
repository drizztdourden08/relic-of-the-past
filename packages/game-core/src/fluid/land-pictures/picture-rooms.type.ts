/* @layer bridge-wasm @kind type */
type PictureRoom = { size: number; pixels: Uint8Array; mask: Uint8Array; entries: Uint8Array };

type PictureRooms = { take: (size: number) => PictureRoom; give: (room: PictureRoom) => void };

export type { PictureRoom, PictureRooms };
