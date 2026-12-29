/* @layer shared-game @kind data */
import type { GuideTexts } from './guide-texts.type';

const GERMAN_GUIDES: GuideTexts = {
  maidenGoOn: [
    ['Dank dir bin ich den Klauen der bösen Monster entkommen. Ich danke dir.'],
    ['Allein konnte Ganon das Siegel der Weisen nicht brechen. Darum benutzte er den Zauberer Agahnim.'],
    ['Mit unserer Kraft brach er das Siegel und schloss uns in diese Kristalle ein.'],
    ['Aber dass du so weit kommst, hat Ganon nicht erwartet. Geh weiter und gib nicht auf. Bitte beeile dich.'],
  ],
  maidenTower: [
    ['Danke, dass du so weit gekommen bist, um mich zu retten. Du bist wirklich der Held der Legende.'],
    ['Ganon wartet in seinem Turm. Er will durch das Tor zwischen den beiden Welten gehen.'],
    ['Ist er einmal in der Lichtwelt, hält ihn niemand mehr auf. In dieser Welt kannst du ihn noch finden.'],
    ['Erfülle, was die Barriere verlangt, und geh an diesen Ort: {tower}. Wir brechen sie mit unserer Kraft.'],
  ],
  sageTest: [
    ['Gut. Zur Probe: Kannst du mir das hier bringen: {pendant}? Es liegt an diesem Ort: {dungeon}.'],
    ['Bringst du es her, erzähle ich dir mehr von der Legende und gebe dir etwas dafür.'],
    ['Nun mach dich auf den Weg.'],
  ],
  sageTestAnywhere: [
    ['Gut. Zur Probe: Kannst du das hier finden und mir bringen: {pendant}?'],
    ['Dann erzähle ich dir mehr von der Legende und gebe dir etwas dafür.'],
  ],
  sageTestPalace: [
    ['Gut. Zur Probe: Kannst du das Böse an diesem Ort besiegen: {dungeon}?'],
    ['Dann erzähle ich dir mehr von der Legende und gebe dir etwas dafür.'],
  ],
  sageThanks: [
    ['Oh. Du hast das Böse an diesem Ort besiegt: {dungeon}. Nun erzähle ich dir mehr von der Legende.'],
    ['Vor langer Zeit schützten die Ritter von Hyrule die Königsfamilie und bewachten die Amulette.'],
    ['Die meisten fielen im großen Krieg. Unter ihren Nachkommen muss ein Held erscheinen.'],
    ['Ich verstehe. Ich glaube dir. Geh und finde die Amulette. Und nimm das hier mit.'],
  ],
  sageDarkWorld: [
    ['Ich bin es, Sahasrahla. Ich spreche durch Telepathie über die Leere hinweg zu dir.'],
    ['Dieser Ort war das Goldene Land, doch eine böse Macht machte daraus die Schattenwelt.'],
    ['Um die Lichtwelt zu retten, musst du die Goldene Macht zurückholen und die sieben Mädchen befreien.'],
    ['Sie sitzen in Dungeons voller Monster und Fallen. Suche in beiden Welten nach ihnen.'],
    ['Nur auf dich kann ich zählen. Bitte erfülle den Wunsch eines alten Mannes.'],
  ],
  sagePearl: [
    ['Aber ich spüre, wie hilflos du bist. Bevor du weitergehst, finde das hier: {item}.'],
    ['Es schützt dich vor dem Zauber der Schattenwelt, damit du deine Gestalt behältst.'],
  ],
  sageCave: [['An diesem Ort ist etwas versteckt: {place}. Geh und hol es dir.']],
  tileTreasure: [
    ['Ich bin es, Sahasrahla. Berührst du diese Tafeln, kann ich durch Telepathie zu dir sprechen.'],
    ['Ein Hinweis: In diesem Palast sind Schätze versteckt. Suche nach allen.'],
  ],
  tilePearl: [
    ['Ich bin es, Sahasrahla, der Älteste. Hast du das hier: {item}? Wenn nicht, suche danach.'],
    ['Wer es trägt, behält in der Schattenwelt seine Gestalt. Vergiss es nicht.'],
  ],
  tileZelda: [['Kannst du mich hören? Ich bin es, Zelda. Ich weiß, du gibst dein Bestes, aber bitte beeile dich...']],
  aginahBook: [
    ['Ich bin Aginah. Im Goldenen Land, das die sieben Weisen versiegelten, regt sich etwas.'],
    ['Das muss ein Vorzeichen der Großen Katastrophe sein, von der das Volk der Hylia sprach.'],
    ['Der Held, so heißt es, wird in der Wüste stehen und das hier haben: {book}.'],
    ['Damit kannst du die Sprache der Hylia lesen. Hast du es nicht, suche danach.'],
  ],
  aginahPendants: [
    ['Du hast die drei Amulette gesammelt.'],
    ['Bist du der Held mit Weisheit, Mut und Kraft, wird dir gehören, was im Wald schläft.'],
  ],
  aginahTrials: [['Deine Prüfungen haben dich stärker gemacht. In dir muss das Blut des Helden fließen...']],
  pedestalAwaits: [['Geh in die Verlorenen Wälder. Was dort im Sockel ruht, wartet auf den Helden.']],
  pedestalStone: [
    ['Am Vorabend der Katastrophe gewinnt der Held die Zeichen der Tugend.'],
    ['Was in diesem Stein schläft, holt er dann heraus, treu dem Geschlecht der Ritter.'],
  ],
  lastPendant: [['Das ist das letzte Amulett. In den Verlorenen Wäldern wartet etwas auf dich.']],
  villageLegend: {
    ask: ['Die Hylia versteckten viele Schätze in diesem Land. Einer davon schläft tief im Wald...'],
    prompt: ['Verstehst du das?'],
    yes: 'Ja',
    no: 'Gar nicht',
  },
  oldManPearl: [
    ['Der Zauberer hat den König getäuscht. Nun will er den Weg in die Schattenwelt öffnen.'],
    ['Für deine Aufgabe brauchst du das hier: {item}. Hast du es nicht, suche danach.'],
    ['Ich kann jetzt nur deine Müdigkeit lindern... Komm jederzeit wieder.'],
  ],
  bullyPearl: [
    ['Was willst du? Hast du mir etwas zu sagen, du dummer Hase?'],
    ['Ich wollte die Goldene Macht. Nun bin ich ein Scheusal und kann nicht zurück.'],
    ['Hätte ich nur das hier: {item}. Dann wäre ich wieder ich. Hau ab. Husch.'],
  ],
  stumpyFlute: {
    ask: ['Hier bekam ich diese Gestalt. In der anderen Welt spielte ich Flöte. Dort verlor ich sie...'],
    prompt: ['Suchst du meine Flöte?'],
    yes: 'Ja',
    no: 'Auf keinen Fall',
  },
  neighbourZora: [
    ['Hallo. Entschuldige den wilden Garten. Ich erzähle dir eine spannende Geschichte.'],
    ['An der Quelle des Flusses liegt ein See voller Zoras, aber er ist schwer zu finden.'],
    ['Dort hütet Zora einen Schatz. He he he. Den würde ich gern sehen.'],
  ],
  gossipSwamp: [
    ['He he. Danke. Weißt du, die Magie der Monster lässt es im Sumpf regnen.'],
    ['Das Zeichen auf dem Boden dort zeigt, welche Magie den Regen beenden kann.'],
  ],
  gossipSwampSecret: [
    ['He he. Danke. Weißt du, die Magie der Monster lässt es im Sumpf regnen.'],
    ['Dort ist ein Zeichen auf dem Boden, aber es ist verwittert. Die richtige Magie musst du selbst finden.'],
  ],
  gossipSwampOpen: [['He he. Danke. Der Regen im Sumpf hat aufgehört. Die Ruine dort steht offen, heißt es.']],
  fortuneTower: [['Abrakadabra. Der wahre Held wird im Turm auf dem Berg einen Schatz finden.']],
};

export { GERMAN_GUIDES };
