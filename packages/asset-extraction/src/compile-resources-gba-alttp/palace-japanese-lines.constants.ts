/* @layer shared-asset-extraction @kind constants */
const NAME_CARD = '[Window 02][Color 14]';

const CURSOR = String.fromCharCode(0xe0e4);

const DOTS = '...';

const DOTS_GLYPH = String.fromCharCode(0x2026);

const ASK_ANSWER = '[Name]![2]こたえは わかったかい?[3]カゴの中を 見せてごらん![Waitkey][Scroll]';

const CATCH_CHOICE = '[2]なぞなぞの こたえは これ?[3]どうする?[Waitkey]'
  + `[Scroll]  ${CURSOR}  カゴに入れる[Scroll]     逃がしてやる[Choose]`;

const FIRST_CATCH_LINE = 445;

const CATCH_LINES: readonly string[] = [
  'コッコを つかまえた!',
  'スナガニを つかまえた!',
  'あみで 20ルピーをとった!',
  'サカナを つかまえた!',
  'フウセンダコを つかまえた!',
  'スライムを つかまえた!',
  'リスを つかまえた!',
  'ニセの マスターソードだ!',
  'あみで リンゴをとった!',
  'キュウリ男を つかまえた!',
];

const PALACE_JAPANESE_LINES: ReadonlyMap<number, string> = new Map([
  [405, `${NAME_CARD}[2]     東の神殿`],
  [406, `${NAME_CARD}[2]    さばくの神殿`],
  [407, `${NAME_CARD}[2]     ヘラの塔`],
  [408, `${NAME_CARD}     レベル1[2]     闇の神殿`],
  [409, `${NAME_CARD}     レベル2[2]    水のほこら`],
  [410, `${NAME_CARD}     レベル3[2]    ドクロの森`],
  [411, `${NAME_CARD}     レベル4[2]   はぐれ者の村`],
  [412, `${NAME_CARD}     レベル5[2]    こおりの塔`],
  [413, `${NAME_CARD}     レベル6[2]    悪魔のぬま`],
  [414, `${NAME_CARD}     レベル7[2]     カメイワ`],
  [415, `${NAME_CARD}     レベル8[2]    ガノンの塔`],
  [416, `${NAME_CARD}[2]   フォーソードの神殿`],
  [421, 'へへっ ありがとよっ。[2]じつは 本当の勇者しか[3]この神殿には 入れないのさ。'],
  [422, 'へへっ ありがとよっ。[2]ここは キミのような 勇者の[3]ために ある神殿なのさ。[Waitkey]'
    + '[Scroll]キミなら きっとぬけられる。[Scroll]...ただし 持てる力を[Scroll]すべて 出しきるんだぞ!'],
  [424, 'もう 力がのこってない...[2]でかいヤツらみたいに[3]木は きれないよ。[Waitkey]'
    + '[Scroll]でも なぞなぞなら[Scroll]大の とくいさ!'],
  [425, '[Name]![2]木は きらずに 木ぼりの[3]ワザを おぼえたんだ![Waitkey]'
    + '[Scroll]ぼくの なぞなぞが とけたら[Scroll]とくべつな物を[Scroll]つくってあげるよ![Waitkey]'
    + `[Scroll]やってみるかい?[Scroll]  ${CURSOR}  やってみる[Scroll]     やめておく[Choose]`],
  [426, 'けっこう カッコイイ物を[2]つくれるんだけどなあ...。'],
  [427, 'このカゴを 持っていきな。[2]こたえだと思う物を 入れて[3]持ってくるんだ。'],
  [428, 'ムシ取りあみを すばやく[2]ふれば つかまえられるぞ。[3]それじゃあ もんだいだ!'],
  [429, `${ASK_ANSWER}おっ せいかいだ![Sound 45][Scroll]うわー 信じられない![Scroll]よーし つぎのもんだいだ!`],
  [430, `${ASK_ANSWER}なにっ あたりだ![Sound 45][Scroll]こんどは ぼくがつくった[Scroll]木ぼりを あげるよ。[Waitkey]`
    + '[Scroll]キミの家に とどけておく。[Scroll]さあ つぎのもんだいだ!'],
  [431, `${ASK_ANSWER}なにっ せいかいだ![Sound 45][Scroll]そんなバカな![Scroll]キミには かなわないよ![Waitkey]`
    + '[Scroll]しかたない わが家につたわる[Scroll]ひみつの 剣のワザを[Scroll]おしえてあげよう...。[Waitkey]'
    + '[Scroll]剣に 力をためたら[Scroll]Bボタンを 何度も[Scroll]おすんだ。[Waitkey]'
    + '[Scroll]そうすれば ためた力が[Scroll]長もちするぞ。'],
  [432, 'うーん... もう なぞなぞが[2]思いつかないや...。[Waitkey]'
    + '[Scroll]ワザを ためしてみるかい?[Scroll]剣に 力をためたら[Waitkey]'
    + '[Scroll]Bボタンを 何度も何度も[Scroll]おしてごらん。'],
  [433, `${ASK_ANSWER}へっへっへ! はずれ![Sound 00][Scroll]カゴは カラにしておくから[Scroll]もう1度 やってみな。`],
  [434, '剣の新しいワザを おぼえた![2]たつまきのように まわって[3]敵を なぎたおせ![Waitkey]'
    + '[Scroll]でも 魔法の力ののこりには[Scroll]気をつけよう...。'],
  [435, 'コケコッコー! なーんだ?[2]見つけて ムシ取りあみで[3]つかまえるんだ!'],
  [436, '水べの ハサミ...[2]なーんだ?'],
  [437, 'ピカピカの まっかな物...[2]なーんだ?'],
  [438, 'しっとり ピチピチ...[2]なーんだ?'],
  [439, 'ドカーン! パラパラッ...[2]なーんだ?'],
  [440, 'ふりかけると プルルン...[2]なーんだ?'],
  [441, '木のみを カリカリ...[2]なーんだ?'],
  [442, 'ぬいてみたら... ざんねん![2]なーんだ?'],
  [443, 'まっかで あま~い物...[2]なーんだ?'],
  [444, 'メガネの さすらい人...[2]なーんだ?'],
  ...CATCH_LINES.map((line, riddle): [number, string] => [FIRST_CATCH_LINE + riddle, `${line}${CATCH_CHOICE}`]),
]);

export { DOTS, DOTS_GLYPH, PALACE_JAPANESE_LINES };
