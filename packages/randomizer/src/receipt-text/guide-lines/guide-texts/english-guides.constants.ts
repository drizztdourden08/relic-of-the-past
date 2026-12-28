/* @layer shared-game @kind data */
import type { GuideTexts } from './guide-texts.type';

const ENGLISH_GUIDES: GuideTexts = {
  maidenGoOn: [
    ['Because of you, I can escape from the clutches of the evil monsters. Thank you.'],
    ['Ganon could not break the seal of the wise men alone. So he used the wizard Agahnim.'],
    ['He cracked the seal with our powers and sealed us inside of these crystals.'],
    ['But Ganon did not plan on you getting this far. Go on, and do not lose heart. Please hurry.'],
  ],
  maidenTower: [
    ['Thank you for coming so far to rescue me. As I thought, you are the legendary Hero.'],
    ['Ganon waits inside of his tower to pass through the gate between the two worlds.'],
    ['Once he enters the Light World, nobody can stop him. In this world you can still find him.'],
    ['Do what the barrier asks and go to this place: {tower}. We will break it with our power.'],
  ],
  sageTest: [
    ['Good. As a test, can you bring me this: {pendant}? It lies in this place: {dungeon}.'],
    ['If you bring it here, I will tell you more of the legend and give you something in return.'],
    ['Now, go forward to that place.'],
  ],
  sageTestAnywhere: [
    ['Good. As a test, can you find this and bring it here: {pendant}?'],
    ['Then I will tell you more of the legend and give you something in return.'],
  ],
  sageTestPalace: [
    ['Good. As a test, can you defeat the evil in this place: {dungeon}?'],
    ['Then I will tell you more of the legend and give you something in return.'],
  ],
  sageThanks: [
    ['Oh. You defeated the evil in this place: {dungeon}. Now I will tell you more of the legend.'],
    ['Long ago the Knights Of Hyrule protected the royalty and guarded the Pendants.'],
    ['Most of them fell in the great war. Among their descendants a Hero must appear.'],
    ['I see. I believe you. Go and find the Pendants. And carry this with you.'],
  ],
  sageDarkWorld: [
    ['It is I, Sahasrahla. I am speaking to you across the void through telepathy.'],
    ['This place was the Golden Land, but evil power turned it into the Dark World.'],
    ['To save the Light World, you must win back the Golden Power and rescue the seven maidens.'],
    ['They are locked in dungeons full of evil creatures and traps. Search both worlds for them.'],
    ['I can rely on only you. Please make this old man\'s wish come true.'],
  ],
  sagePearl: [
    ['But I sense your helplessness. Before you go any further, find this: {item}.'],
    ['It will protect you from the magic of the Dark World, so you can keep your heroic figure.'],
  ],
  sageCave: [['An item is hidden in this place: {place}. Go and get it.']],
  tileTreasure: [
    ['It is I, Sahasrahla. I can talk to you through telepathy when you touch these tiles.'],
    ['Here is a hint. Treasures are hidden in this palace. Look for all of them.'],
  ],
  tilePearl: [
    ['It is I, Sahasrahla the elder. Do you have this: {item}? If not, look for it.'],
    ['Whoever holds it keeps his form in the Dark World. Do not forget it.'],
  ],
  tileZelda: [['Can you hear me? It is me, Zelda. I know you are doing your best, but please hurry...']],
};

export { ENGLISH_GUIDES };
