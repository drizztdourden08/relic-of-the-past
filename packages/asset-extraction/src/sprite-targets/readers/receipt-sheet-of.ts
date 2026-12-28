/* @layer shared-asset-extraction @kind logic */
const receiptSheetOf = (picture: number): number => {
  if (picture === 0x23 || picture >= 0x37) return 0x5d;
  return picture === 0x0c || picture >= 0x24 ? 0x5c : 0x5b;
};

export { receiptSheetOf };
