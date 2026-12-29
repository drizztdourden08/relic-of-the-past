/* @layer shared-asset-extraction @kind constants */
const CURSOR = String.fromCharCode(0xe0e4);

const GROVE_LINES_JAPANESE: readonly string[] = [
  `むすこは ここで 動物たちと[2]ボールあそびを していた。[3]きみも やらんか? 剣でボールを[Waitkey][Scroll]うって 6本の木を ひからせる。[Scroll]ボールに あたっては いかんぞ![Waitkey][Scroll]  ${CURSOR}  あそぶ ([Number 02][Number 01][Number 00]ルピー)[Scroll]     またこんど[Choose]`,
  `つづけて かったのは [Number 07][Number 06]かい[2]  ${CURSOR}  あそぶ ([Number 02][Number 01][Number 00]ルピー)[3]     またこんど[Choose]`,
  '[Number 02][Number 01][Number 00]ルピー ひつようじゃ。',
  '鳥たちと まっておるよ。',
  `ぜんぶ ひかった! [Number 02][Number 01][Number 00]ルピー![2]  ${CURSOR}  うけとる[3]     もっと はやく![Choose]`,
  'むすこに そっくりじゃ!',
  'さいごの ボールじゃった。[2]ルピーが ころがっていく...[3]でも いい しょうぶじゃった!',
  '3かいも! むすこは 星が出るまで[2]あそんで ウサギたちが[3]足もとで ねむっておった。[Waitkey][Scroll]ありがとう。あの子の わらい声が[Scroll]きこえた 気がする。[Scroll]この300ルピーを うけとってくれ。',
  `おい! オレのともだちが ツボに[2]かくれて オレが まぜる。[3]見つけたら ルピーが ふえるぞ![Waitkey][Scroll]やってみるか?[Scroll]  ${CURSOR}  やる![Scroll]     やめておく[Choose]`,
  `つづけて かったのは [Number 07][Number 06]かい[2]  ${CURSOR}  やる![3]     やめておく[Choose]`,
  `${CURSOR} 20ルピー[2]  50ルピー[3]  100ルピー[Choose3]`,
  'へっ! 先に ルピーを見せろ!',
  'こわいのか? ハハハ!',
  `ボヨン! [Number 02][Number 01][Number 00]ルピーだ![2]  ${CURSOR}  うけとる[3]     ぜんぶか ゼロか![Choose]`,
  'ちぇっ! もって かえれよ。',
  'ハハハ! はずれだ![2]ルピーは いただきだ!',
  'よ...4かいも? なんで...?[2]......[3]300ルピーやる。だまってろよ!',
  `1かい [Number 02][Number 01][Number 00]ルピーだ。[2]  ${CURSOR}  やる![3]     やめておく[Choose]`,
  'ぜんぶ ひかった! [Number 02][Number 01][Number 00]ルピー![2]つぎは もっと はやいぞ!',
];

export { GROVE_LINES_JAPANESE };
