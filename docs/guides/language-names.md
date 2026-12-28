<!-- @layer docs @kind doc -->
<!-- @wiki-title: Renaming Things in the Game -->
# Renaming Things in the Game

A name such as the Flute or the Pegasus Boots is written in many dialogue lines and on the pause menu.
The name tool lets you write it once. Every line and every menu screen that mentions it follows.

Nothing changes until you pick something. A profile with no names pack, on a language set with no
changed name, plays the text exactly as before.

## Rename a name

1. Open **Data**, then **Languages**, and open a language set of your own. An installed set is read only:
   copy it first.
2. Open the **Names** tab and choose **Convert names in this set**. The tool finds each place the set
   spells a name out and links it to the name. Review the list, then accept. The text reads the same
   afterwards, and you can undo the conversion.
3. Pick a name and type its new value. In French and German, fill in the gender, the number and whether
   the name elides, so the article in front of it stays right. A form can be set by hand when the derived
   one is wrong.
4. **In the game** shows each line that uses the name, drawn the way the game draws it. A line that got
   longer is wrapped again. The **Issues** tab lists any line that no longer fits.

**Reset to original** gives a name its first value back.

## Use a names pack

A names pack holds names and nothing else. It works on any language set that has names for its language.

1. Get a names pack from the Hookshop. In **Data**, **Languages**, **Names packs**, an empty list has a
   button that opens it. An installed pack is read only: choose **Make a copy** to change it.
2. Select a pack, or open the layers of your profile, and choose **Add a names pack**.
3. Order the layers. The top one wins when two packs rename the same thing.
4. Choose **Use for this profile**. The game text is rebuilt with the new names.

The pack finds its names in the dialogue by itself, also in a language set that was never converted. The
language set stays as it is. With **Vanilla Safe** on, the game starts with the original text.

Remove every pack from the profile to go back to the names of the language set.

## Share your names

- **Package names** makes a names pack from a set you renamed. Choose only the names you changed, or every
  name. **Export** writes a `.rnames` file you can send to someone.
- **Names from a patch** compares one of your sets with a fan translation you imported and lists the names
  the patch changed. Untick what you do not want, give the pack a title and add it to your packs.
- **Import a names pack** adds a `.rnames` file someone sent you.

A names pack never carries a dialogue line, so it is safe to share. A full language set holds the game's
text: keep it for yourself unless you wrote all of it.
