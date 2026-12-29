/* @layer shared-asset-extraction @kind constants */
const CURSOR = String.fromCharCode(0xe0e4);
const DOTS = String.fromCharCode(0x2026);

const GROVE_LINES_JAPANESE: readonly string[] = [
  `むすこは どうぶつと[2]ボールあそびを していた。[3]きみも やらんか?[Waitkey][Scroll]剣で うって 6本の木を[Scroll]ひからせる。あたるなよ![Waitkey][Scroll]  ${CURSOR}  あそぶ [Number 02][Number 01][Number 00]ルピー[Scroll]     またこんど[Choose]`,
  `れんしょう [Number 07][Number 06]かい[2]  ${CURSOR}  あそぶ [Number 02][Number 01][Number 00]ルピー[3]     またこんど[Choose]`,
  '[Number 02][Number 01][Number 00]ルピー ひつようじゃ。',
  'とりたちと まっておるよ。',
  `やった! [Number 02][Number 01][Number 00]ルピー![2]  ${CURSOR}  うけとる[3]     もっと はやく![Choose]`,
  'むすこに そっくりじゃ!',
  `さいごの ボールじゃった。[2]ルピーが ころがっていく${DOTS}[3]いい しょうぶじゃった!`,
  '3かいも! むすこは[2]ほしが出るまで あそんだ。[3]ウサギも ねむっておった。[Waitkey][Scroll]ありがとう。あの子の[Scroll]わらい声が きこえた。[Scroll]300ルピーを やろう。',
  `オレのともだちが ツボに[2]かくれて オレが まぜる。[3]見つけたら ルピーばいだ![Waitkey][Scroll]やってみるか?[Scroll]  ${CURSOR}  やる![Scroll]     やめておく[Choose]`,
  `れんしょう [Number 07][Number 06]かい[2]  ${CURSOR}  やる![3]     やめておく[Choose]`,
  `${CURSOR} 20ルピー[2]  50ルピー[3]  100ルピー[Choose3]`,
  '先に ルピーを見せろ!',
  'こわいのか? ハハハ!',
  `ボヨン! [Number 02][Number 01][Number 00]ルピーだ![2]  ${CURSOR}  うけとる[3]     ぜんぶか ゼロか![Choose]`,
  'ちぇっ! もって かえれよ。',
  'ハハハ! はずれだ![2]ルピーは いただきだ!',
  `よ${DOTS}4かいも? なんで${DOTS}?[2]${DOTS}${DOTS}[3]300ルピーだ。だまってろ!`,
  'やった! [Number 02][Number 01][Number 00]ルピー![2]つぎは もっと はやいぞ!',
];

export { GROVE_LINES_JAPANESE };
