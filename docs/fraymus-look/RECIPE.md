# The recipe: how to give Fraymus OS One this look again

Everything here was made with the commands below, in this order. The kit and its tools are in the team repo, in the folder `fraymus-look`. Below, `KIT` is that folder.

## 1. Run the studio

On your own computer, the way the main README says. Without installing anything, the way it was done here:

```
node KIT/os-one/trial.mjs <this folder> 4502 <a project that has vite, react and @vitejs/plugin-react>
```

It builds a copy in `/tmp` and opens it on http://127.0.0.1:4502/. Do the same with the earlier look, commit `2861859`, on port 4501, so the two can stand side by side:

```
git worktree add ../os-one-main 2861859
node KIT/os-one/trial.mjs ../os-one-main 4501 <the same project>
```

## 2. Take the pictures from before

```
node KIT/walk.mjs KIT/os-one/screens.json http://127.0.0.1:4501/ before
```

`screens.json` lists the 21 screens and the buttons that open them, and how to switch Dark and Light. The project in the pictures is the studio's own Portfolio template.

## 3. Lay the look over it

| File | What to do |
|---|---|
| `client/src/look/fraymus.css`, `client/src/look/fonts/` | Copy from `KIT` |
| `client/src/look/os-look.css` | Made by hand for this studio |
| `client/src/main.jsx` | Two lines, after `./styles.css`: `import "./look/fraymus.css"` and `import "./look/os-look.css"` |

By hand, with the reason for each:

- The handbook's color names (`--acc`, `--panel`, `--line` and so on) point at the city's colors, and once more on every board that stays dark by day.
- Brain and Seal write colors on the parts themselves. The sheet finds those by value, always as `rgb(…)`, with `!important`.
- Side panels scroll when the window is low, because their parts must not be squeezed.
- The before picture of Mail was left out, because that tab shows an address. The trial copy shows a stand-in address.

## 4. Check it

```
node --test server/opeg.test.mjs
node KIT/walk.mjs KIT/os-one/screens.json http://127.0.0.1:4502/ after
node KIT/same-screens.mjs KIT/os-one/screens.json http://127.0.0.1:4501/ http://127.0.0.1:4502/
```

Good is: 4 tests pass, every screen says `ok`, and every screen says `same`.

## 5. Make the picture sheets

```
python3 KIT/sheet.py docs/fraymus-look/pictures/2-code.jpg 3 640 before/code-night-desk.png after/code-day-desk.png after/code-night-desk.png
```

The numbers are how many in a row and how wide each one is. Look at every picture for an address or a name before it goes up.
