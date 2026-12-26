# Fraymus OS One in the look of Fraymus City, step by step

Every Fraymus project is getting the look of Fraymus City. This page grows by one part for each step, with pictures and a plain explanation. Every step is its own commit on the branch `duet/fraymus-look`. It has been on `main` since December 25, 2026, on Vaughn's word. The earlier look is the commit `2861859`. How to do it all again: [RECIPE.md](RECIPE.md).

**What changes and what doesn't.** Only how the studio looks. The look is a sheet that lies over `client/src/styles.css`, which is unchanged. No workspace, no route, no engine and no text is edited.

**How the pictures are made.** The studio runs from this repo on a cloud computer: its own server and its own page, with small stand-ins for the packages that only mail, zips and Mongo need. Nothing outside that computer is reached. The project in the pictures is the studio's own Portfolio template.

## Step 1. The studio before

![Nine of the sixteen tabs before: Code, CRUD, Canvas, Seal, Brain, Emoji Coder, Dispatch, WASM and Screw](pictures/1-before.jpg)

![Canvas, Brain and Screw before, with Light picked in Settings](pictures/1-before-light.jpg)

What I saw, and what the look has to solve:

- **Good bones.** The handbook's color names are used nearly everywhere, so most of the look can go in by pointing those names at the city's colors.
- **Small words.** Most helper text is 10 or 11 px, and some is 9. The city keeps to 13 px or more.
- **Light doesn't reach every tab.** With Light picked, the code boards, Canvas and Screw stay dark while their words turn dark too, so they can't be read. On the Brain, 151 labels are too pale.
- **Sixteen tabs look alike.** Only the green mark on the tab says where you are.

## Step 2. The front of the building, and the Code tab

![Code: before, by day, by night](pictures/2-code.jpg)

- **The kit.** `client/src/look/fraymus.css` and `client/src/look/fonts/` hold the colors and letters that all Fraymus projects share. `client/src/look/os-look.css` is what is special to this studio. Two lines in `client/src/main.jsx` load them.
- **The color names point at the city's colors.** `--acc`, `--panel`, `--line` and the others keep working, so a new workspace made the handbook's way wears the look by itself.
- **The front.** The name hangs on an indigo board with an amber edge. The tabs are a row of doors under it, and an awning hangs over the work.
- **Code.** The library is a shelf of paper cards, the editor is a dark board, and the preview stands in an amber frame. What is inside the preview is the user's own page and isn't touched.
- **Day and night** follow Dark and Light in the studio's own Settings.

## Step 3. The workshops

![CRUD, REPL, Canvas, 8-bit, Production and OPEG: before, by day, by night](pictures/3-workshops-1.jpg)

![HTML and JS, Emoji, Emoji Coder, Dispatch and WASM: before, by day, by night](pictures/3-workshops-2.jpg)

- **Awnings in four colors:** purple, green, blue and red, in turn, so the tab next door never looks the same.
- **Steps and lists are paper cards,** and the one you're on is amber.
- **Code, logs and screens stay dark boards by day too,** with cream words, so Light can be read on every tab.
- **Canvas** lost its own purple and is a board with paper pinned on it.
- On the left and right sides, parts used to be squeezed when the window was low. Now the side scrolls instead.

## Step 4. Seal, Brain, Screw, the dialogs and the phone

![Seal, Brain and Screw: before, by day, by night](pictures/4-seal-brain-screw.jpg)

![Export by day, VM by night, Settings by day](pictures/4-dialogs.jpg)

![On a phone: Code, CRUD, Seal, Emoji Coder, Brain, Screw and Export](pictures/4-phone.jpg)

- **Brain and Seal** write some colors on the parts themselves, so the sheet finds those colors and swaps them. A new color written that way needs one more line in `os-look.css`.
- **Screw** is a broadcast desk with an amber frame around the screen. What the engine draws inside it is unchanged.
- **Dialogs** are boards held up in front of the street.
- **On a phone** the tabs slide in one row, every button is at least 40 px high, and no tab is wider than the phone.

## Step 5. What was checked, and what is still to check

**Checked**

- **Only the look changed.** `main` and this branch ran side by side. On 21 screens (all sixteen tabs, plus Export, Publish, VM, the command list and Settings) the words, links, buttons and boxes are the same, and neither has an error on the page.
- **Easy to read.** Those 21 screens were looked at by day and by night, on a computer and on a phone: no pale words, nothing under 13 px, nothing wider than the phone, and no button too small for a thumb.
- **The studio's own test,** `server/opeg.test.mjs`: 4 of 4 pass.
- **No GitHub checks.** This repo has none, and no pull request was opened.

**Not checked here**

- 8-bit and Production with a real photo, camera or video, Mail with a real mailbox, Seal's voice, and a React preview, because those need services or packages that aren't on this computer. Their empty screens were looked at.
- The Login page of the branch `fraymus-portal`, which isn't in `main`. It uses the same building blocks, so most of the look will reach it. Both branches change `client/src/main.jsx`, so look at that file when they are joined.
- A real phone, and the owner's own computers.
- The pictures in the main README and in `docs/os` still show the earlier look.

**Take it off, or put it back**

Remove the two lines with `./look/` in them from `client/src/main.jsx`. Put them back to have it again.
