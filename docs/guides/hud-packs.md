<!-- @layer docs @kind doc -->
<!-- @wiki-title: Sharing a HUD -->
# Sharing a HUD

A HUD pack is one `.rhud` file with a HUD in it. You can make one from a HUD you built in the editor,
and you can import one that someone else made.

The HUD editor is an experimental feature. Turn on Developer Mode and Experimental Features to reach it,
then open **HUD packs** in its title bar.

## Import a HUD

1. In the HUD editor, open **HUD packs** and choose **Import a HUD pack**. Opening a `.rhud` file from
   your computer, or installing one from the Hookshop, does the same. A file that cannot be imported
   gives a message with the reason.
2. Pick it under **Use in game**, in the group **Imported**. The list shows its author and the parts it
   has: play HUD, notices, start menu, quick menu.

An imported HUD never replaces one of yours. It is read only. Choose **Make a copy** to change it. A part
the pack does not have keeps its usual look. An older pack that misses a point of the checklist still
imports, and the checklist of its copy names what is missing.

The licence of the pack decides if you may copy it. With "All rights reserved" the button is off, and the
list says why. Your copy keeps the name, the author and the licence of the first HUD it came from, and so
does the file when you export it. A copy of a copy still names that first HUD. The lists show it as
"Based on", with the name and the author.

A pack with markup or an address in its texts, its name or its author is refused. The description may
hold a plain `https` address.

Delete it from the same list. A profile that used it goes back to Majora, the first built-in HUD.

## Export your HUD

1. Open your own HUD in the editor. A built-in or an imported one needs a copy first.
2. Open **HUD packs**, then **Export this HUD**. Fill in the name, the author, the version, the licence
   and a description.
3. Choose **Export** and pick where the file goes. Nothing is uploaded.

**Export** stays off until every point of the checklist is done. A pack needs its own styled notices and a
start menu that reaches every item, bottle and medallion and shows which button closes it. For a missing
set of notices or a missing menu, the list can add the one of the built-in HUD yours started from, ready
for you to style. The quick menu is optional.

Pictures from the game are not in the file. The pack names them, and each player sees the ones from
their own ROM. The button pictures you imported are in the file, so share only pictures you may share.
