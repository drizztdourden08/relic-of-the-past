<!-- @layer packages @kind doc -->
# Tables of the game

Stronger enemies, other prices and other prizes, without code.

List the tables in `tables` of `mod.json`, and write a file for each:

```json
{ "tables": ["enemies", "prices", "drops"] }
```

What you do not write stays as it is in the game. The level `"content"` is enough.

**`tables/enemies.json`** changes ordinary enemies by their type. `rotp-mod list enemies` prints the types that work. Bosses and sprites that belong to a scene are refused:

```json
{
  "0x41": { "health": 12, "harm": "much", "drops": "rupees" },
  "0x42": { "health": 8 }
}
```

`health` goes from 1 to 240. `harm` and `drops` take the same words as an enemy of your own, see "Enemies of your own".

**`tables/prices.json`** changes what the shops ask for, from 0 to 999 rupees. The sign on the shelf shows the new price:

```json
{ "red-potion": 80, "heart": 5 }
```

The names are {{list prices}}. The last two are the sellers without a shelf. Other shops have no name here. A rule on the event `shop` reaches the shelf of the bomb shop too.

**`tables/drops.json`** changes what is in the packs of prizes that enemies leave behind:

```json
{ "bombs": ["bomb", "bomb", "four-bombs", "fairy"] }
```

- The packs are `hearts`, `rupees`, `magic`, `bombs`, `arrows`, `mixed` and `rich`.
- A list has 1 to 8 prizes: {{list prizes}}. The game goes through a pack in order, and a shorter list is repeated until there are 8.
- How often an enemy leaves something at all stays as it is.
- An enemy of your own that names a pack leaves what the table puts into it.

**Together with others.** When two mods change the same thing, the lowest one in the Mods Manager counts. For an enemy that holds for each field alone. A rule on the same thing gets the value of the table and may change it again. While a seed or a race is played, tables rest.
