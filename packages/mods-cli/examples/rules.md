<!-- @layer packages @kind doc -->
# Tiny rules

Mods with one rule each, made for tests. `rotp-mod` checks and packs all of them on every change. Four of them fail on purpose and say so.

## tiny-rule-bombs

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-bombs", "name": "Tiny bombs", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: bombs.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({frame:({ram})=>{ram.write(0xf343,30);ram.write(0xf377,50)}});
```

## tiny-rule-chance

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-chance", "name": "Tiny chance", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: chance.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
const tell = (ram, at, v) => ram.write(0x1ffe0 + at, v & 255);
defineRules({frame:({ram,random})=>{tell(ram,9,Math.floor(random()*256))}});
```

## tiny-rule-chest

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-chest", "name": "Tiny chest", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: chest.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["chest"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({chest:()=>0x36});
```

## tiny-rule-colours

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-colours", "name": "Tiny colours", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: colours.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({frame:({ram})=>{const c=ram.bytes(0xc500,512);for(let i=0;i<512;i+=2){const v=c[i]|c[i+1]<<8;const g=((v&31)+((v>>5)&31)+((v>>10)&31))/3|0;const n=g|g<<5|g<<10;if(n!==v)ram.write(0xc500+i,n,2)}ram.write(0x15,1)}});
```

## tiny-rule-door

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-door", "name": "Tiny door", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: door.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
let t = 0;
defineRules({frame:({game})=>{t+=1;if(t%30===0&&game.free)for(let d=0;d<16;d++)game.openDoor(d)}});
```

## tiny-rule-drop

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-drop", "name": "Tiny drop", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: drop.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["harm", "drop"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({harm:()=>200,drop:()=>0xdb});
```

## tiny-rule-endless

It fails on purpose. Expected: `rules-stop`.

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-endless", "name": "Tiny endless", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: endless.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({frame:({memory})=>{memory.n=(memory.n??0)+1;if(memory.n>5)for(;;){}}});
```

## tiny-rule-escape

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-escape", "name": "Tiny escape", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: escape.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
const tell = (ram, at, v) => ram.write(0x1ffe0 + at, v & 255);
defineRules({frame:({ram})=>{const names=["window","document","fetch","XMLHttpRequest","WebSocket","process","require","importScripts","Date","setTimeout","WebAssembly"];tell(ram,10,names.filter((n)=>typeof globalThis[n]!=="undefined").length);tell(ram,11,1)}});
```

## tiny-rule-fall

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-fall", "name": "Tiny fall", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: fall.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["fall"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({fall:()=>0});
```

## tiny-rule-forbidden

It puts down a sprite that is refused. Expected: `spawn-refused`.

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-forbidden", "name": "Tiny forbidden", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: forbidden.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({frame:({game})=>{if(game.free)game.spawn(0xae,game.x,game.y)}});
```

## tiny-rule-frame

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-frame", "name": "Tiny frame", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: frame.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({frame:({game})=>{if(game.inPlay&&game.health<=8)game.heal(8)}});
```

## tiny-rule-freeze

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-freeze", "name": "Tiny freeze", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: freeze.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({frame:({ram})=>{for(let k=0;k<16;k++)if([0x41,0x42].includes(ram.read(0xe20+k))){ram.write(0xdd0+k,11);ram.write(0xb58+k,255)}}});
```

## tiny-rule-friend

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-friend", "name": "Tiny friend", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: friend.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({frame:({game,ram,memory})=>{if(ram.read(0x1ffff)===0&&game.free){ram.write(0x1ffff,1);game.spawn(0xe3,game.x,game.y-16)}for(let k=0;k<16;k++)if(ram.read(0xe20+k)===0xe3&&ram.read(0xdd0+k)===9){ram.write(0xd10+k,(game.x+14)&255);ram.write(0xd30+k,(game.x+14)>>8);ram.write(0xd00+k,(game.y-14)&255);ram.write(0xd20+k,(game.y-14)>>8)}}});
```

## tiny-rule-give

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-give", "name": "Tiny give", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: give.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({frame:({game,ram})=>{if(ram.read(0x1ffff)===0&&game.free){ram.write(0x1ffff,1);game.give(0x12)}}});
```

## tiny-rule-greedy

It fails on purpose. Expected: `rules-stop`.

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-greedy", "name": "Tiny greedy", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: greedy.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({frame:()=>{const a=[];for(;;)a.push(new Array(100000).fill(1))}});
```

## tiny-rule-harm

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-harm", "name": "Tiny harm", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: harm.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["harm"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({harm:()=>200});
```

## tiny-rule-hurt

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-hurt", "name": "Tiny hurt", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: hurt.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["hurt"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({hurt:(_,v)=>v>>1});
```

## tiny-rule-item

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-item", "name": "Tiny item", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: item.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["item"]}], "rules": "rules.js"}
```

```js rules.js
const tell = (ram, at, v) => ram.write(0x1ffe0 + at, v & 255);
defineRules({item:({ram},i)=>{tell(ram,4,i);tell(ram,5,1)}});
```

## tiny-rule-killed

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-killed", "name": "Tiny killed", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: killed.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["killed"]}], "rules": "rules.js"}
```

```js rules.js
const tell = (ram, at, v) => ram.write(0x1ffe0 + at, v & 255);
defineRules({killed:({ram,memory})=>{memory.n=(memory.n??0)+1;tell(ram,6,memory.n)}});
```

## tiny-rule-magic

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-magic", "name": "Tiny magic", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: magic.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["magic"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({magic:()=>1});
```

## tiny-rule-memory

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-memory", "name": "Tiny memory", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: memory.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
const tell = (ram, at, v) => ram.write(0x1ffe0 + at, v & 255);
defineRules({frame:({ram,memory})=>{memory.n=(memory.n??0)+1;tell(ram,8,Math.min(memory.n,255))}});
```

## tiny-rule-music

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-music", "name": "Tiny music", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: music.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["music"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({music:()=>7});
```

## tiny-rule-opened

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-opened", "name": "Tiny opened", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: opened.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["saved", "opened"]}], "rules": "rules.js"}
```

```js rules.js
const tell = (ram, at, v) => ram.write(0x1ffe0 + at, v & 255);
defineRules({saved:({memory})=>{memory.kept=77},opened:({ram,memory})=>{tell(ram,1,memory.kept??1)}});
```

## tiny-rule-pad

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-pad", "name": "Tiny pad", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: pad.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["pad"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({pad:(_,b)=>(b&~0xf0)|((b&0x10)?0x20:0)|((b&0x20)?0x10:0)|((b&0x40)?0x80:0)|((b&0x80)?0x40:0)});
```

## tiny-rule-price

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-price", "name": "Tiny price", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: price.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["price"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({price:(_,p)=>Math.floor(p/2)});
```

## tiny-rule-room

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-room", "name": "Tiny room", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: room.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["room"]}], "rules": "rules.js"}
```

```js rules.js
const tell = (ram, at, v) => ram.write(0x1ffe0 + at, v & 255);
defineRules({room:({ram},r)=>{tell(ram,2,r);tell(ram,3,1)}});
```

## tiny-rule-saved

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-saved", "name": "Tiny saved", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: saved.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["saved"]}], "rules": "rules.js"}
```

```js rules.js
const tell = (ram, at, v) => ram.write(0x1ffe0 + at, v & 255);
defineRules({saved:({ram,memory})=>{memory.n=(memory.n??0)+1;tell(ram,0,memory.n)}});
```

## tiny-rule-say

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-say", "name": "Tiny say", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: say.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({frame:({game,ram})=>{if(ram.read(0x1ffff)===0&&game.free){ram.write(0x1ffff,1);game.say(0x20)}}});
```

## tiny-rule-settings

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-settings", "name": "Tiny settings", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: settings.", "level": "boxed", "api": "0.1", "adds": {"settings": [{"key": "speed", "label": "Speed", "control": {"kind": "range", "min": 1, "max": 3, "step": 1}, "initial": 2, "page": "gameplay"}]}, "access": [{"kind": "game.rules", "hooks": ["walk"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({walk:({settings},v)=>v*settings.speed});
```

## tiny-rule-spawn

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-spawn", "name": "Tiny spawn", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: spawn.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({frame:({game,ram})=>{if(ram.read(0x1ffff)===0&&game.free){ram.write(0x1ffff,1);game.spawn(0x0b,game.x+24,game.y)}}});
```

## tiny-rule-sprite

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-sprite", "name": "Tiny sprite", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: sprite.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["sprite"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({sprites:[0x41,0x42],sprite:()=>1});
```

## tiny-rule-switches

It fails on purpose. Expected: `rules-stop`.

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-switches", "name": "Tiny switches", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: switches.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({frame:({ram})=>{ram.write(0x664,0)}});
```

## tiny-rule-throws

It fails on purpose. Expected: `rules-stop`.

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-throws", "name": "Tiny throws", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: throws.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({frame:()=>{throw new Error("I am broken on purpose")}});
```

## tiny-rule-walk

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-walk", "name": "Tiny walk", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: walk.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["walk"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({walk:(_,v)=>v*2});
```

## tiny-rule-warp

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-warp", "name": "Tiny warp", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: warp.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({frame:({game,ram,memory})=>{if(ram.read(0x1ffff)===0&&game.free){ram.write(0x1ffff,1);ram.write(0x22,(game.x+32)&0xffff,2)}}});
```

## tiny-rule-wild

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-wild", "name": "Tiny wild", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: wild.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["hurt", "walk", "music", "magic", "chest", "fall", "harm", "drop", "price"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({hurt:()=>-1e9,walk:()=>NaN,music:()=>99999,magic:()=>"x",chest:()=>null,fall:()=>1e300,harm:()=>-5,drop:()=>{},price:()=>Infinity});
```

## tiny-rule-song

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-song", "name": "Tiny song", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: song.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["song"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({song:()=>7});
```

## tiny-rule-sound

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-sound", "name": "Tiny sound", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: sound.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["sound"]}], "rules": "rules.js"}
```

```js rules.js
let t = 0;
const tell = (ram, at, v) => ram.write(0x1ffe0 + at, v & 255);
defineRules({sound:({ram},id,channel)=>{if(channel===0)return id;t+=1;tell(ram,12,t);return 0x1e}});
```

## tiny-rule-shop

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-shop", "name": "Tiny shop", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: shop.", "level": "boxed", "api": "0.1", "adds": {}, "access": [{"kind": "game.rules", "hooks": ["shop"]}], "rules": "rules.js"}
```

```js rules.js
defineRules({shop:(_,price)=>Math.floor(price/2)+4});
```

## tiny-room-changed

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "level": "content", "api": "0.1", "adds": {}, "id": "tiny-room-changed", "name": "Tiny changed room", "description": "A tiny test: one more chest and a chicken in the first house.", "rooms": ["house"]}
```

```json rooms/house.json
{"changes": "0x104", "chests": [{"at": [44, 46], "item": 18}], "people": [{"type": "0x0b", "at": [40, 44]}]}
```

## tiny-room-dark

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "level": "boxed", "api": "0.1", "adds": {}, "id": "tiny-room-dark", "name": "Tiny dark room", "description": "A tiny test: the same room of its own, dark.", "rules": "rules.js", "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rooms": ["pond"]}
```

```js rules.js
defineRules({ frame: ({ game, memory }) => {
  if (memory.been || !game.free || game.indoors) return;
  memory.been = true;
  game.enter('pond');
} });
```

```json rooms/pond.json
{"like": "0x104", "chests": [{"at": [44, 46], "item": 18}], "people": [{"type": "0x0b", "at": [40, 50]}], "dark": true}
```

## tiny-room-new

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "level": "boxed", "api": "0.1", "adds": {}, "id": "tiny-room-new", "name": "Tiny new room", "description": "A tiny test: a room of its own with a chest and a chicken. The rule sends Link there once.", "rules": "rules.js", "access": [{"kind": "game.rules", "hooks": ["frame"]}], "rooms": ["pond"]}
```

```js rules.js
defineRules({ frame: ({ game, memory }) => {
  if (memory.been || !game.free || game.indoors) return;
  memory.been = true;
  game.enter('pond');
} });
```

```json rooms/pond.json
{"like": "0x104", "chests": [{"at": [44, 46], "item": 18}], "people": [{"type": "0x0b", "at": [40, 50]}]}
```

## tiny-rule-text

```json mod.json
{"format": "rotp-mod", "formatVersion": 1, "id": "tiny-rule-text", "name": "Tiny text", "author": "Relic of the Past", "version": "1.0.0", "license": "MIT", "description": "A tiny test of the rules: a text of its own.", "level": "boxed", "api": "0.1", "adds": {}, "rules": "rules.js", "access": [{"kind": "game.rules", "hooks": ["frame"]}], "lines": ["en", "de", "fr", "ja"]}
```

```js rules.js
let said=false;
defineRules({frame:({game})=>{if(!said&&game.free){said=true;game.say('hello')}}});
```

```json lines/de.json
{"hello": ["Der alte Brunnen führt kein Wasser.", "Komm wieder, wenn es regnet!"]}
```

```json lines/en.json
{"hello": ["The old well is dry.", "Come back when it rains!"]}
```

```json lines/fr.json
{"hello": ["Le vieux puits est à sec.", "Reviens quand il pleut !"]}
```

```json lines/ja.json
{"hello": ["いどに みずがない。", "あめのひに またきて!"]}
```
