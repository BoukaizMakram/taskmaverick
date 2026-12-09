# Storyboard: editing it (for the agent)

The storyboard (`/storyboard`, `components/Storyboard.jsx`) is the user's board of the videos'
frames. What the user changes on it lives apart from the captured frames, in
`content/storyboard/<video>.json` (and `trash.json` for the Trash). This page is how to change it
when the user asks.

## The rule: change only what was asked — DO NOT CHANGE HOW IT LOOKS

When the user asks for an edit on the storyboard ("retype frame 3 of Date & time", "make that
text red", "move the bubble up", "add a line called …"):

- Change **exactly** that, with `scripts/storyboard.mjs` (below). Never rewrite the edits file by
  hand, never recapture (`gen:storyboard`), never touch the demos' CSS or components for it, never
  "tidy" other frames, positions, sizes, colors or fonts.
- Look first (`frame`, `texts`), then change, then look again to confirm. Say what changed in the
  user's words (line name + frame number, as the board shows them).
- An open storyboard page shows the change within ~3 seconds (it polls the file's revision) and
  keeps the user's own unsaved edits (it merges); the user can Ctrl+Z it on the page.
- If the user's request is about the look of the whole board or the video itself, that is not a
  storyboard edit: ask.

## The command line

```
node scripts/storyboard.mjs help                  # every command
node scripts/storyboard.mjs lines                 # lines: id, name, number of frames
node scripts/storyboard.mjs frames "date"         # frames of a line, named <line>:<n> as numbered on the board
node scripts/storyboard.mjs frame "date:3"        # its note, its assets (key, name, box), what was changed
node scripts/storyboard.mjs texts "date:3" bubble # the texts of an asset, with their keys
node scripts/storyboard.mjs find "Knowledge Base" # frames whose label, note or texts say it
```

`--video increased-efficiency-v2` for the other video (`improved-quality-v2` is the default,
`trash` the Trash). A frame is `<line>:<n>` (the line by id, name, or the start of its name; `n` as
the board numbers it, from 1 in each line) or its id. An asset is its key (or its name); a part of
one is the key `texts` prints (`report/0.0.1.2`, `report/0.0.1#1` = a piece of text beside others).

Changes (each one saved like the page saves: with the file's revision, a backup kept):

| Command | What it does |
| --- | --- |
| `note <frame> <words>` | the note under a frame (`""` takes it off) |
| `name <frame> <words>` | the name a frame shows in its header instead of its label (`""` takes it off; the sidebar's **Name** does the same). The label stays what the video's director reads, so a name never changes how a video plays |
| `text <frame> <key> <words>` | retype a text, in that frame alone (nothing is linked, since 2026-11-09); `\n` = new line in a chat bubble |
| `move <frame> <asset> <dx> <dy>` | move by stage px (a frame is 1600 × 900); `--to x y` puts its top-left corner there |
| `scale <frame> <asset> <s>` | scale a UI element (it keeps its proportions) |
| `size <frame> <asset> <w> <h>` | the size of a box: picture, spotlight, chat bubble (its words keep their size) |
| `tip <frame> <bubble> <dx> <dy>` | move where a bubble's tail points |
| `style <frame> <asset> k=v …` | what the sidebar sets: `opacity rotate radius fill stroke strokeWidth shadow blur bgBlur color font size weight align lineHeight letterSpacing` (`blur`: layer blur px, `bgBlur`: background blur px; `k=` takes one off; fonts `inter montserrat poppins`) |
| `lock <frame> <asset> w\|h\|wh\|none` | lock its width, height or both: the handles and W / H leave them as they are |
| `bubbles <width> [--lock]` | every chat box of the board that wide, **not locked** (the user, 2026-10-07; `--lock` locks the width; **300**, run again after a recapture) |
| `tail <frame> <chat box> on\|off` · `tails on\|off` | one chat box's tail, or every one of the board (only those that have one) |
| `words <frame> <chat box> show\|hide` | show the words of an empty chat box (a typing frame), or hide them |
| `highlight <frame> <x> <y> <w> <h> [--z n]` | a yellow rectangle there (the demos' `.iq2-mark`); `--z` its place in the stack (under a hand: lower than the hand's) |
| `add-html <frame> <name> <file> <x> <y> <w> <h>` | an asset made of that HTML (a player bar, a badge…), at that place |
| `typing <file.json>` | chat boxes mid-typing in one save: `[{"frame": id, "asset": key, "key": text key, "text": "As Teams\n\n"}]` (shows the words, set to the first words plus empty lines) |
| `moves <file.json>` | many moves in one save: `[{"frame": id, "asset": key, "dx": 0, "dy": 12.5}]` (stage px, added to where the asset is now) |
| `layer <frame> <asset> <back|front|backward|forward>` | the stacking: send an asset to the back / front, or one step down / up |
| `paint <frame> <background|asset> <color|preset|json>` | a frame's background, or an asset's fill: a color, a ready paint id (`PAINT_PRESETS`: night, gold, carbon, rose-gold…) or a gradient as JSON; `none` takes it off |
| `animate <frame> <chat box> <handwrite|off> [letters/s]` | the chat box's words are written by a pen when the slide is played (the blue play button at the slide's top right); `off` takes it away |
| `put-back <frame> <asset>` | the asset as captured (place, size, scale, tail, styles; words stay) |
| `hide <frame> <asset>` · `reset <frame>` | take an asset out · the frame as captured (note stays) |
| `duplicate <frame>` · `blank <frame or line>` | a copy after it · a blank frame after it / at the end of a line |
| `delete <frame> …` | to the Trash, with its line's name |
| `to-line <frame> <line> [n]` | move a frame to another line |
| `line-add <name> [--after <line> | --first]` · `line-rename <line> <name>` · `line-duplicate <line>` · `line-delete <line>` | lines (a deleted line's frames go to the Trash; a line of videos is duplicated as one) |
| `line-view <line> videos|slides` | a line of videos (Animations) as videos, one player each, or as the slides they are made of (the sidebar's **Show**) |
| `export [file]` · `import <file>` · `backups` · `backup` · `restore <backup>` | files (below) |

## Files, revisions, backups

- `content/storyboard/<video>.json` holds the edits (`lib/storyboardEdits.mjs` documents every
  field) and `rev`, bumped on every save. A save made from an older revision is refused (409) and
  the page merges and saves again, so the page and the command line never overwrite each other
  (`lib/storyboardStore.mjs`, `/api/storyboard`).
- Backups: `content/storyboard/backups/<video>/<time>--<reason>.json`. Always before an import or
  a restore, at most one every 10 minutes while saving, the newest 80 kept. The sidebar lists them
  (nothing picked → Backups → Restore) and `/api/storyboard/backups` serves them.
- Export (sidebar or `export`): every board and the Trash in one file
  (`{mark: 'taskmaverick-storyboard-export', version, exportedAt, boards}`, `makeExport` /
  `readExport` in `lib/storyboardEdits.mjs`), editable: Import puts it back. Without the file
  (production), the page downloads the storyboard as it was before it imports.
- **A reload keeps your place (the user, 2026-10-13: "when I refresh the website using f5 or ctrl+shift+r or any way, I wanna be where I was before, when I refresh it takes me up"):** the board
  is a canvas, not a scrolled page, so the browser has no position to give back and it used to open on the first row every time. The view is kept in `localStorage`
  (`storyboard:view:<video>`, one per board and the Trash) as the board point in the middle of the window plus the zoom (`keepView` / `restoreView` in `lib/storyboardView.mjs`: the same
  place is in the middle of a window of any size), each time a move settles and on `pagehide` / `visibilitychange` (a reload in the 130 ms before a move has settled keeps where it was
  heading). The board opens on it (`opened` effect in `components/Storyboard.jsx`); it is only ignored when it is not usable or its middle is nowhere near the board (a line deleted:
  the bounds are every frame and label, NOT the rows, which are only the labels' width), then the first row as before. The other long pages scroll the window, and the browser already
  returns to the same spot after F5 and Ctrl+Shift+R (checked: the landing page, both libraries, `/improved-quality-v2`).

## Chat boxes: 300 wide, not locked (the user, 2026-10-06; unlocked 2026-10-07)

Every chat box on the boards is **300 wide (stage px), not locked** (2026-10-07: the lock was removed by default, on both boards; the sidebar's lock still locks one); a new one (Shift+A)
starts that way. A chat box given a width wraps its words to it: as captured they flow as one text
(the demo's own lines were made for its width), words retyped keep their own lines, and a box made
narrower sends its words to the next line (the font never changes). Its height follows its words
(`sizes` [w, 0]) unless one was given. After `npm run gen:storyboard` the new frames' boxes are not
sized yet: `node scripts/storyboard.mjs bubbles 300` (and `--video increased-efficiency-v2`).

## Chat boxes centered vertically (the user, 2026-10-06)

Every chat box on the storyboard sits with its vertical middle on the frame's (y = 450 of 900); only
its height position changed (its x is where the user put it). A box's middle is the middle of its words
(`bubbleBoxOf`), so it was measured in the browser (every frame drawn live, the words' middle in stage
px) and moved by the difference with `moves`: 85 boxes on Improved Quality (all lines but "The tablet and
its Knowledge Base", which the user had just reviewed and keeps as placed) and 36 on Increased
Efficiency. A new line of frames, a recapture or a retyped box (it grows) needs it again.

## Background designs (the user, 2026-10-07: "not changing just colors, I need different styles")

A background can be a DESIGN, not a color: an `add-html` asset 1600 x 900 at 0,0 (inline SVG / CSS gradients only), sent `layer ... back`, over the frame's own background paint. Ten were made for the Scratch line (styles 15-24): dot grid (a dot field masked to thicken round the words), blueprint (40 / 200 px grid + cross marks), aurora (big blurred orbs), diagonal split (SVG polygons), topography (seeded noisy contour rings), signal rings (concentric circles with nodes), hex mesh (a honeycomb fading away from the words), waves (layered paths), pinstripe (a repeating 135-degree gradient + a beam), light rays (blurred polygons fanning from the top). Each has the inset panel (`r2-rectangle` at 28,28, 1170 x 844, radius 40: frosted glass on dark, white card with a shadow on light), a typeface, the text 360 wide and an accent bar 96 x 4 placed 30 px under the measured text. Replace one design: `hide <frame> <asset>`, `add-html` again, `layer ... back`.

## Handwriting: words written by a pen (the user, 2026-10-07: "literally handwritten, not word by word, not line by line")

A chat box can have an animation, `anims.<bubble key> = {type: 'handwrite', cps}` (letters a second: the sidebar's **Speed** slider, 4 to 60, default 22; older ones hold `wps` or `seconds`) on its frame (sidebar: **Handwriting**, `animate` on the command line; copied by a duplicate and by Ctrl+C / V). It lives **in the slide itself**: a frame with one shows a small **blue round play button with a white triangle at its top right** while it is selected (a white square while playing; Esc or the button stops it). Playing writes the words with a pen along the strokes of the letters. `lib/storyboardHandwriting.mjs` (pure, tested) thins the text's pixels to a center line (Zhang-Suen), splits it into lines of text, then into pieces that touch (a letter, or a whole word in a joined hand), and walks them like a hand: line after line, piece after piece left to right, a stem from its top down, the dot of an i and the bar of a t after their letter; `components/storyboardHandwriting.js` draws the words on a canvas in their own font, shows them through a pen-thick mask the pen paints, with a small nib at its tip, then puts the page's own words back (the frame never changes). The words are hidden only while the pen writes. Not in the storyboard video player (yet).

The **Fonts** line (above Scratch in `improved-quality-v2`, `line-add Fonts --first`): the same slide in 14 handwriting faces (Caveat, Kalam, Patrick Hand, Indie Flower, Shadows Into Light, Reenie Beanie, Dancing Script, Permanent Marker, Homemade Apple, Nanum Pen Script, Gloria Hallelujah, Covered By Your Grace, Zeyada, Sacramento), each with its handwriting animation and a note naming the font. Fonts are `next/font/google` instances in `app/layout.jsx` (`preload: false`) and ids in `FONTS` (`lib/storyboardEdits.mjs`) / `FONT_STACK`, `FONT_MATCH` (`components/storyboardDom.js`).

## Font size and line height (the user, 2026-10-07: "I change the font size and it just spreads the lines apart")

A text's line height is automatic (1.3 x its size) until someone sets it; a set one is a fixed px number. Changing the font size in the sidebar now moves a set line height with it (`scaledLineHeight`), and a number field only saves when its value was really changed (clicking into Line height and out again used to save the number it showed, which then stayed put while the size changed). The one frame that had such a frozen value (`links/bubble`, 45.49 at 34.99, identical to automatic) was set back to automatic.

## No empty chat boxes: they show the start of their words (the user, 2026-10-06)

A frame of "Bubble, no words" (the box popped, the words not yet typed) never shows an empty yellow
box: it shows the first half of the first line of the words that will come (3 words: the first 2; 2
words: the first 1), followed by empty lines, so the box keeps the size of all its words and looks like
mid-typing. It is `bubbles.words = true` plus a retyped text (`typing`); the numbers of lines were
measured from the box itself (`[data-sb-mode="empty"]`, its wrapped words at 300 wide). A new frame of
that kind, or a recapture's, needs it again.

## Captured frames never show a click half done (the user, 2026-10-06)

The frame "After the click" is taken when what the click did is finished: `planChapter`
(`lib/storyboardFrames.mjs`) waits for the stop's `settle` (seconds) when it has one, else 0.55 s after
it. Micro-training's Submit folds the quiz and the video into a Done tile, which takes longer than that
(the frame once showed it 13% open, the hand cut off under the card): its stop has
`settle: MICRO.done + .1`. Give any new click whose effect is slow a `settle`.

## No tails on the storyboard (the user, 2026-10-06)

Every chat box on the storyboard has its tail taken off (`tails off`; per box: `frames[id].bubbles`,
`{tail: false}`; the sidebar's Chat box section turns it back on). The frames that only showed a tail
("Tail", "Hand coming out, tail halfway") and the "Tail fading" frames that then looked like the one
before were moved to the Trash (24 on Improved Quality); frames with a note, or made / edited by the
user, were kept. The videos themselves still have their tails (that is the demos' rule in CLAUDE.md).
To dim a tablet's board under an open panel, use its own shade: `style <frame> tablet/0.0.0.0.1
opacity=0.5` (`.mi-demo-shade`, the layer the demos dim with).

## The split design: every frame looks like the model (the user, 2026-10-07)

**2026-10-08 (the user, after the second slide of the Fonts line): the backdrop is TWO layers.** A light **Plate** over the whole slide
(-1.69, -2.25, 1601.69 x 904.35, gradient #656a73 -> #9ea4b0) and over it a darker **Panel** over the right side behind the words
(x 1042.6, 559 x 904, gradient #404245 / #333537 / #444547), so the dark gray can be moved from left to right between slides. Every slide
outside Scratch and Fonts has them (a slide of only words: the panel covers the whole slide). `scripts/storyboard-split.mjs` takes both from
the frame given by `--backdrop` (default `knowledge/bubble#9`, Fonts slide 2) and skips the lines Scratch, Fonts and Animations by default; the old
description below (one plate over the left part) is what it was before.

**The Panel moves; the video plays it (the user, 2026-10-08, first video "The tablet and its Knowledge Base"): "no transition between slides — real animation: cursor moving, the rectangle coming from the right to the left when we want to say something, tablet not changing, handwriting".**
The Panel has three places (`plan.panel` in `lib/storyboardSplit.mjs`): `right` (behind the words, the default of a frame with a Plate),
`full` (a words-only slide: covers everything) and `away` (parked off the right edge: a slide where nothing is said yet; `--panel-away <line>`,
default `knowledge`). It is the same size in every slide, so the video slides it. The player (`lib/storyboardPlayer.mjs`) pairs layers between
two slides by **role** (`roleOf`: every chat box = `words`, the layer named Tablet = `tablet`, Hand = `hand`, others by key): the tablet and the
hand glide instead of fading. Menus (Knowledge Base, Onboarding...) dim the rest of the tablet in the slides: `tablet/0.0.0.0.1` at opacity 0.6,
so the video dims it too.

**One video for each run of lines (the user, 2026-10-09: "after finishing a scene I see the next one: the mission, then the alerts, then the link, ... the video proof last, then a video on the right side of that slide with all of the above"; earlier the same day: "make the other videos for the other storyboards, same pacing, same everything").**
The runs are a table, `VIDEO_RUNS` in `lib/storyboardVideos.mjs` (a line that is in no run, like Scratch, Fonts or a line of your own, has no video): Improved Quality has 6 (the Animations reel, a line of videos: see The Animations line below; the Knowledge Base; the mission: instructions, alerts, links, translation,
steps, micro-training, photos and videos, photo proof, video proof; the tablet, the mission and the ratings: emphasis, self-rating, peer ratings; what managers see: Business Proofs, mobile, documented evidence; the web report: web,
remote, performer, timestamp, closing words), Increased Efficiency has 4. A player sits at the right of the last frame of the last line of each run (`videoSpots` in `components/Storyboard.jsx`), plays the frames of all its lines in order (the
bar has a mark where each line starts, the label says which line and frame) and is made ready only when it comes near the screen (`armed`, an IntersectionObserver in `components/StoryboardPlayer.jsx`). All of them are made by the same director, so what
is said below holds for every run; between two scenes the words of the first go out, the next ones are written, outlines go out first and come in after the art. What makes it work for runs that are not the first: the cursor goes straight from a click to the next
one when no new words come between them (one piece of work), else it clicks, fades out and comes in again from the words for the next click (`together`, `clickOut`). **The art** of a slide is any of Tablet, Mission, Team board, Lifted mission, Report, Board, Names, Dates,
Mission cards, Isolated missions, Layer (`isArt`; the main one has the role `tablet`); **a click** is where the demo made its click ripple when the slides have ripples (the ripple
itself is not played: the video has its own ring), else where the cursor rests when the art changes; the demo's chat box with no words yet is not played; a cursor with no click is
not shown; **the last click of a part** has no slide after it, so it is made at the end of its last frame (press, ring, the cursor fades: `endClick`); a title with nothing typed yet
is not played. A part ends on its last frame (a title one stays 2.4 s).

**The video is not the slides one after the other (the user, 2026-10-08): "don't worry about the slides, just make me a good video".** The player's
director (`directorOf` in `components/storyboardPlayerDom.js`) turns the slides of a line into the script of the video; the slides are never changed:
- **Slides that are not played:** one that only holds the start of the next one's words (`isTypingStep`: "As Teams", "Teams Are"), one that shows the
  tablet, a title or the words half faded (a layer's `opacity` under 1: a step of a fade), one that looks like the one before. The video never shows
  incomplete or faded text.
- **Words:** a chat box's words are always written by the pen (the chalkboard hand), at the chat box's Speed (sidebar Handwriting, words a second),
  else 22 letters a second (a little faster than 3 words a second; the user, 2026-10-09). Words that stay from one slide to the next are not written again. A **title and the conclusion** fade in small and grow (see below); one that comes after the art waits until the art has gone out (tablet out,
  the Panel wiping across), then it comes in.
- **Highlights and what is drawn over the art** (a Highlight, the timeline of a video, a ripple: `isOverlay`) come in only after the art they point at
  is in place (`LATE`: a moment after the move ends, then a short fade), and go out first; they never glide. The frame stays on long enough to see them.
- **The cursor** (the Hand layer; the user, 2026-10-09) is ONE cursor, on screen from its first click to the end of the scene (it fades out slowly with the
  scene change). It comes in once from the top left of the words, goes to the **exact middle of what it clicks** (`centerHand`; what is clicked is the word the slide makes bold, else what it highlights, else what is under its cursor on the slide; checked: Menu button, Knowledge Base, Onboarding and the video are each 0 to 1 px from the fingertip; the words themselves when the
  clicked button / menu row / card has one text, else the thing's middle; the menu is the button labelled Menu, not the plus; a video's play button is the middle
  of `.iq2-kb-film`), hovers, clicks (it presses, a ring spreads, THEN the screen changes), and goes **straight on to the next thing to click**: menu →
  Knowledge Base → Onboarding → the video's play button. A *click* is where the slide has the cursor when the tablet changes in the next slide
  (`sources` in `directorOf`); the slides in between (the same tablet, only the cursor and a highlight moving) are not played (`dropped`), the frame after a
  click already has the cursor at the next thing. The cursor is never crossfaded with another one (that was the flicker). **It is always on top of the tablet that changes** (a frame is drawn over the one before: the cursor that glides is the NEW frame's, the old one waits out of sight, and the ring spreads over the new tablet; the old way, the cursor under the fading-in tablet, looked like the cursor fading out before the click). Checked by pixels (yellow in the cursor's box at every 0.06 s). Every move takes 0.6 s (`STD_MOVE`; a click move `CLICK_TOTAL` 1.15 s: the cursor stays on what it clicks, going along with the tablet as it glides, presses, the screen changes, and only THEN does the cursor go on; 
  a click move 1.4 times that, the cursor waits for the press), a hover 0.3 s; holds are short (`HOLD`: 0.4 to 1.4 s).
- **Hover:** the text under the cursor is as it is in the software until the cursor arrives; then it turns bold with a text stroke, smoothly, and **does not
  move** (what the slide did to it - bolder, bigger, nudged - is stripped from the slide, `emph`, and only tells which text it is). **Click:** the cursor
  presses, a ring spreads, then the cursor fades out and the screen changes.
- **After a title** the next scene is the one with its text (a tablet by itself in the middle is not shown). **Words that a slide shows while the cursor is still
  at work** (Knowledge Is Readily Accessible, on the slide where the drawer opens) are written after the click that opens what they are about (Onboarding), and
  the dark panel stays away until then. **A title and the conclusion** fade in small and grow; the first title fades out growing when the tablet comes, the conclusion stays on (it does not fade out at the end) (`TITLE`); the slides that show the
  title smaller or fainter (steps of that) are not played, the video does it.
- **Highlights** wait for the cursor to have arrived and be resting on them, then fade in (`LATE`); one that the slide draws earlier is moved to that frame.
- **The video's timeline** (the layer named Video timeline) is put exactly on the bottom of the film (its width, its bottom edge) and runs by the clock (0:00 up).
  The film is a real `<video>`: loaded as soon as the frame before it is built, it **plays by itself** while the video plays (set right only when it drifts
  by 0.4 s; set by the clock when the video is scrubbed), and is paused when its frame is left. The words that came after the Onboarding click stay (with the
  panel and the tablet beside them) while the video plays; the frame stays on for 4.5 s of it. The cursor stays on the film and leaves with the tablet at the
  scene change (it does not fade on its own).
- **Centering:** when the right side is gone (the Panel parked off the slide, `away`) the tablet and what is on it go to the middle of the video
  (`centerArt`) and glide to the left again when words come.
- **Speed (the user, 2026-10-09):** the pen's Speed slider is in **letters** a second (4 to 60; `anims` hold `cps`; older `wps` is read as 6 letters a word; an older `seconds` was only the old default, the video does not follow it), because words are not all as long;
  `node scripts/storyboard.mjs animate <frame> <chat box> handwrite [letters/s]`.
- The move animations are made when a move starts (a paused one holds its first keyframe and would override the fades the frames do by their clock).

**A good video of the software (the user, 2026-10-09/10: "scroll animation in the software, expanding to show mission details in a smooth way ... check every frame").**
- **The software moves, it is not crossfaded.** Two slides of the same screen (same tree, 3 levels deep: `morphable`) are one screen in two states: every
  element goes from its old inline values to its new ones (`morph`, `MORPH_PROPS`: transform, scale, opacity, visibility, height, width, top, left, maxHeight,
  gridTemplateRows, marginTop, clipPath, and the screen's own place) — the checklist scrolls, the chip opens into Mission Details, the quiz folds into its
  Done tile, the knob slides. A card the demo names (`data-card`, `data-mission-id`, `data-iq-target`: `MOVE_KEYS`) that is somewhere else in the next slide
  **glides there** (`glideFrom`): a claimed mission goes from Open to Claimed, the priority card rises to the top and the others slide down. Cards of one board
  laid out another way glide too (`magicMove`). Something put in the place of another (a picture by the video it took) is just swapped. The software shown by
  another piece altogether (the phones, then the tablet; overlap under 0.6 or another class) goes, then the other comes (`other`, `artSwap`, `artLeaves`).
- **Clicks, from the demo's own names.** The slides are named after the hand's stops (`lib/storyboardFrames.mjs`: "Hand on X (k of n)", "Click X (k of n)",
  "After the click (k of n)"). `clickTarget` (`lib/demoTargets.mjs`) gives the stop of the click (HAND_STOPS of the story) and `targetSelector` its element
  (the demos' TARGETS, now shared from `lib/demoTargets.mjs`; the steps' one spot is the n-th Yes): the cursor goes exactly there. A ripple's slide that still
  shows the screen before the click (a photo, a video come a moment later) is not played: the click gives the slide after it at once. "After the click" with
  no slide of its own click (the No before Add video) was made from the slide before. A "Click" of another stop than the slide before's: its change came from
  that one (the knob drag), this click's own comes after. A list still scrolling under a still cursor is not a click (`clicked`).
- **The cursor:** a click that ends its work fades in the next slide, drawn over the new screen (`handGone`); when the screen goes on by itself before the next
  click (the lesson plays, the quiz comes up) the cursor rests where it clicked (`rest`); a held stop **drags** (`drag`, `DRAG`): the rating knob goes with the
  cursor, Business Proofs and the report are swiped up as they scroll. A click's frame always rests `HOLD.rest` (0.45 s) after its move (a click was cut off).
- **Filmed from further back:** a slide that has the software going under the words' side (the ratings zoomed in) is zoomed out to fit the left side, whole,
  with the cursor and outlines (`fitArt`, `FIT`; measured on every layout by what paints, a device frame drawn by `::before` included; the layer may sit in
  the demo's scaled camera: moved by what the screen says, `zoomLayer`).
- **The words use the whole right side** (the user, 2026-10-10: "this whole space should be able to be used when writing", "font size 50"): in the video a
  chat box on the right has its words 45 px and ONE width everywhere, 380 px (what the room at the right of a tablet gives them: from where the tablet's frame is SEEN to end, 1173, to the edge, less 24 each side), in the middle of the room: with no tablet (a mission, the web report) the room is the dark side and the words are the same width in the middle of it (`spreadWords`, `WORDS`, `DEVICE`); the slides keep their 300 boxes.
- **Outlines:** one that changes place or size goes quickly and the new one comes once the screen is still; one only nudged (12 px) glides; the same one under
  another name stays; on an opening slide they come after the software (`late`, `keep`).
- **More rules from making the Animations reel (2026-10-12):** a **zoom** (the art's own scale changes by a third or more) is slower than the other moves,
  0.9 s (`ZOOM_MOVE`); a Panel stacked **over** the art in one of two slides stays over it all through the move (what runs under the words is cut all the way: the
  screen's black bezel never shows over the panel); a **title replaced by another title** leaves growing like any title; a card **lifted out of its board** (`Lifted
  mission`, `Isolated missions`) pops: it grows from 80% to its size, a little over, 0.6 s, around its own middle; **words only, then the software** (or the software,
  then words only) is a change of scene like a title is (the old goes, then the new comes: never both half there), and the software coming in alone after words only
  is a beat of its own (it is not dropped as an empty slide); art with nothing in common with the art before it (phones, then a tablet) goes out and the next comes after.
  A duplicate of a slide plays by the rules of its source's scene (`sceneOf`).
- **Smooth and the same in every video (the user, 2026-10-12: "fix this timeline … smooth out the pop animation and don't highlight … claim and close should have no highlights … run a pass over all videos to check for any issue like stutter, highlight behind UI, not smooth transitions … consistent across all videos").** Found by playing every video of both boards frame by frame (30 a second) and looking at what changes from one frame to the next (a frame that changes far more than its neighbours is a cut or a jump), then fixed in the engine, so every video has it:
  - **Words always have the gray side behind them** (the user, 2026-10-21: "some videos has this issue, where text background is not visible yet text is still visible"). In the Knowledge Base
    video, the words of `knowledge/words` are kept over `knowledge/result`, the menu the click opened (`wordsFirst`), and that slide has its gray side parked off the picture (x 1600). The
    words floated over the light plate. Two fixes in the director:
    - the kept words bring their gray side with them when it is in place on their slide (`bringPanel`);
    - a last pass gives any slide that shows words while its gray side is parked the gray side of the nearest slide that has it in place, of its own scene first (after `leaveOnNewScreen`,
      every video, every line).

    The detailed twins already did this; they now share `bringPanel`.
  - **The video's timeline** (the layer named Video timeline) is as wide as the film, flush with its bottom edge, its two bottom corners as round as the film's (`placeTimelines`, `components/storyboardDom.js`; the card the film is in clips the film to that radius). It is drawn at its own box and scaled to the film's width, so what is in it keeps its proportions; the art filmed from further back (`fitArt`) had scaled it a second time, so it came out 25% narrower, floating under the film. The board's frames place it the same way (it is one thing).
  - **The pop** (a card lifted out of its board: the layers `Lifted mission`, `Isolated missions`): the lifted card is drawn exactly over the board's own card, which the slide has hidden, and **rises from there** (`liftSpan`, `liftKeys`): it grows to its lifted size with a settle of about 2% and goes in a straight line, 0.85 s (`LIFT_MOVE`), the board dimming by the same clock; then the board goes and the card glides to the middle, 0.85 s. Before, the board swelled 5% and shrank back at the start (the demo's camera is zoomed more in the slide that has the card lifted, and the screen's own scale was what was moved), the card faded in somewhere else and the isolate was a cut. The demo's step of the lift (`emphasis/fading`) is not played: the video lifts in one move.
  - **No yellow outline in the pop and in claim and close** (`NO_MARKS`: `emphasis` of Improved Quality, `claim` and `close` of Increased Efficiency: the demo's outline is not played there; the Animations line's pop and claim slides have none either, `plain`). An outline that is the same one a little further on glides as the NEW frame's copy, so it is over the new art all the way and never goes behind it.
  - **A screen is moved by where it IS on the screen, not by its styles** (`glideSpan`): the root of a slide's art goes from where (and how big) the old one is to where the new one is, whatever camera the demo had in each slide. A lifted layer is put on another by its card, a copied layer by its piece (under its stage and camera wrappers: `anchorOf`, `coreOf`), tops side by side (a card that grows keeps its top). **The same software on the move glides and scales** (the Panel wipe's tablet to the left) instead of one going out and another coming in through nothing: `differentArt` tells different software apart by what it is (class, shape, words), never by where it is.
  - **Nothing starts or stops at speed.** The move runs on an eased clock, so something that starts part way through (the screen changes once the cursor has pressed, a swipe once the finger is down) used to start at the fastest the clock goes: now it eases in over its own part of the move (`windowEasing`, `windowKeys`, the animation's `easing`), and every fade is a smoothstep over its part in the time of the move (`fadeFrames`).
  - **No hard cuts at a click.** The new screen comes in over the old one in a short dissolve (`takeOver`, `TAKE_OVER`: 0.22 of the move) and the old goes once it is covered (the picture never dips): what is the same does not change, what is different is crossed. The Knowledge Base drawer slides in from the right where the menu was (`arrives`).
  - **Layout changes are animated** (`flip`): what is in both screens and is somewhere else now goes from where it was (a card that grows, the things under it that go lower, the rest higher when a row is gone), a box that is taller grows down, over the same part of the move; the two screens' children are paired by what they are (tag, class, words) in order (`pairKids`), so a thing put in among others does not make each one after it the one before.
  - **The jumps that were left after all of that** (found by the same frame-by-frame look, 8 of them, each a different cause): (1) a section that folds from `none` to `0.93fr` cannot be moved through (a track list and `none` do not interpolate: it switches half way, and everything under it jumped 11 px): its own height goes from the one to the other (`sameTracks`, `heightOf`); (2) a thing the demo grows (a gallery row, a reveal) already moves what is after it, because the page lays it out lower by itself, and the glide of the layout (`flip`) moved it again: the sections under it started a second time too far (the report table, 5 px): `flip` takes off what the things above it in the flow have grown (`carried`, `sum`; not what is absolutely positioned: a line drawn down a side makes no room); (3) a thing that is only in the old screen (a phone that goes) fades out where it was, over the first part of the move, instead of going at once (`found.gone` of `flip`, `showGone`: the old screen is not shown but for the way down to each of them, shown with its own paint hidden, and everything else that hangs on that way hidden by its opacity: `visibility: hidden` on the whole old screen is NOT enough, what the demo reveals by itself paints on, a ghost of the old rating card stayed to the end of the move); it shows where the new screen has nothing over it, where it has an opaque thing over it (a card's white) it is cut as before; words, numbers, times, colors and faces that change in a thing that stays change AT ONCE, as in the software (a crossfade of them was tried: the old one is under the new screen, so what came out was a blink, the old gone and the new fading in); (4) a card lifted out of a board only rises from the card of the board when that card is seen on the board of the same scene (`liftSpan`: not hidden, not scrolled out of its window, not the board of another scene under a page): else it grows where it is and fades in (the reel's Scroll to Drag popped a card in at half size from a card hidden under the page).
  - **No stutter while it plays** (a Chrome trace of a real-time play, the CPU profile attributed to each picture: `getBoundingClientRect` asked of a page that has just changed is what costs: it lays the whole screen out, and what the picture asks for after it lays it out again). (1) The page was asked where things are **every picture** (`layoutKeyOf` for "has the layout changed", the cursor's place in `clickAt` during a click: 10 ms a picture): now the size of the player is watched (`ResizeObserver`) and a click only asks for the cursor's element. (2) Getting the **next slide ready** (drawn, laid out, the pen made ready, every animation made: 60 to 140 ms) was all done in the first picture of each hold, which stopped the video there: it is a **step in each picture of the hold** now (`prepareAhead`: 1 drawn, 2 laid out — `build` no longer lays out, `ensureLayout` does —, 3 the pens, 4 the animations; a step that is done is kept, so a move that comes first does what is left at once; a jump on the bar still does it all at once). (3) The **pen** (`components/storyboardHandwriting.js`; its cost was the letters' pixels): when the canvas is big (200,000 px or more) the letters are thinned and walked from the same words drawn on a canvas twice as small (`GRID`: a quarter of the pixels to read and walk; the pen is as thick as the strokes, the path differs by under a pixel and was checked frame by frame against full size: at most 40 of a million pixels differ), their pixels are read as one number each (not four), a font's ascent is asked once for each font (not for every word), the path of words already made ready is kept (`PATHS`: the same words set the same way), and `thin` is faster (the same skeleton, tested). (4) A slide's chat boxes were **drawn again** (and the video's picture drawn twice) after every slide was drawn, because the fonts were "loading" (`whenFontsLoaded`): it does nothing when they are in already (`document.fonts.check`). (5) The pen of the first slide is made ready when the pointer **rests** on a video for a quarter of a second (`warm`, `onPointerEnter` of the player: not while the board is moving under the pointer), not as the video starts (60 to 120 ms there). What is left is the first time of anything: a new slide's style and layout (20 to 30 ms for a big screen, the phone's; it cannot be split: the page styles the whole new tree at once), and the first pen with a font (the glyphs drawn for the first time, 25 to 55 ms). In "The tablet and its Knowledge Base" (dev server, a real-time play): pictures over 16.7 ms 109 → 57, over 33 ms 10 → 5, the worst 133 → 58 ms (the first picture of a play, which has all of it to make); the light videos (Increased Efficiency) are at 3 to 5 ms a picture, a few pictures over 16.7 ms in all. **Looking for all of this again: `node scripts/storyboard-qa.mjs cuts|marks|play`** (the site running; `--video`, `--line "<part of a title>"`, `--fps`, `--keep <dir>`): `cuts` renders every video by seeking at 30 a second and prints the second of every jump (a picture that changes far more than its neighbours is a cut), `marks` finds a yellow outline drawn behind the software, or a popped card that hides what it is round, `play` is the real-time trace above (slow pictures in order, what each did).
- **A video of its own pace and look: PROFILES (`lib/storyboardVideos.mjs`, the user, 2026-10-13: "only the video of Documented evidence" = What managers see, the run that ends with that line):** 10 s in all (`tempo`, `natural`, `rest`, the pen at 42 letters a second); the tablet as the slides have it, over the edge of the gray plate (`asSlides`: not filmed from further back, the words 50 px in the room at its right); the menu opening **dims everything else in the tablet** (`dimMenu`: the software's own shade, `.bn-shade`, that the demo hides, `.sb-dim-menu` in Storyboard.css); what the cursor rests on **thickens over 0.55 s** (`hover`: the stroke grows with the video's time in `pensAt`; a stage has `transition: none !important`, so the usual bold, a CSS transition, came all at once in every video — the other videos still have that); and the list of Business Proofs is **scrolled once, continuously, by the time** (`scroll`: `oneScroll` in `directorOf` plays only the first slide of each scene after the click that opens the list, with the art of the last, and `driveScroll` moves the list from where it opens to where it ends, easing in and out, so the words change over it without it stopping; no hand on it). A video with no profile is exactly as before.
- **The lesson screen (the user, 2026-10-13: "when I hit the video of the shelving standards show what I sent as a new UI, like a video under it a quiz, while fading out the mission details, then after hitting Submit & Close go back to mission details"):** in the mission video, the click on the training video (Micro-training) opens a screen of its own, `lib/storyboardLesson.mjs` (the blurred video with its play button, the Quiz bar with its arrows, "1. Please select ALL of the correct statements.", the statements with their boxes, Submit & Close; CSS `.sb-lq-*` in Storyboard.css), drawn in the place of the mission details; the mission fades out, the lesson comes, the cursor ticks the first two statements and hits Submit & Close, the lesson fades out and the mission details come back with the training done. `lessonBeats` in `directorOf` puts the three beats in (the slides between, the video growing in the mission and its inline quiz, are not played; `PROFILES.mission.lesson`); the asset is made in the page (`sb-lesson:<state>`), not captured.
  **The video plays, and it is about stock shelving (the user, 2026-10-13: "make the video on top playing before answering the quiz, and make the quiz and video about stock shelfing"):** the lesson's video is the real clip of the training tile (`public/demo-quality/shelving-training.mp4`, 6 s; a stock-room shelf), not a blurred still. The lesson opens **paused** (`sb-lesson:play`: the first picture blurred, the big play button, no bar; the mission fades out as it comes in) and the cursor goes to the play button (`LESSON_PLAY`); it presses, and over `LESSON_FILM` (`lib/storyboardLesson.mjs`) the picture clears, the button goes, the bar runs from `0:06` to `0:00` and the clip plays by the video's clock (`film` in `directorOf`, the `film` block and `runFilm` in the player's `pensAt`; the slide is `rest` with `holdSel`, so the cursor waits on the button for the 6 s); the picture is on its LAST frame after (`public/demo-quality/shelving-training-end.jpg`, so there is no jump back to the first), and only then the cursor goes to the statements, ticks the first two and presses Submit & Close. The quiz is three stock-shelving statements (heavy items on the lower shelves; containers labeled, label out, older stock first; the wrong one: boxes on the floor when the shelves are full). The clip's length is in `LESSON_FILM.clip` (change both if the file is replaced).
  **The cursor in the mission video (the user, 2026-10-13: "make sure the cursor go and click doesn't stop at something for a while before clicking", "don't show the cursor coming from text when going to video ... just show the cursor fade in from where it was left", "don't fade out the cursor after the quiz just keep it visible from quiz to add photo and video going to the right place and clicking"):** `PROFILES.mission` has `keepCursor` and `dwell`. `dwell: 0.12`: a cursor that has come to what it clicks presses 0.12 s after it arrives (it was over half a second: the hover's lead + fade + pause; `tune.natural` / `tune.rest` per slide in `timelineOf`). `keepCursor`: the cursor is one thing from its first click to the last (the one fade is after the last click, Add video): between two scenes it does not fade out and come back from the caption; it rests where it pressed (the card scrolls under it) while the next scene's words are written, then goes to the next click from there (`rest` slides, `cursorOnly` so an otherwise empty beat is still dropped; the words slide `~words` keeps it). The first cursor of the video (the translate button) still comes in from its words: there is no place it was left.
  **The rating (the user, 2026-10-13: "the submit button should become gray after submit, and blue before", "the cursor is slower than the slide, it should be the one dragging the slide so stay put on top of the knob"; the video "The tablet, the mission, the ratings"):** (1) the cursor that drags the knob (or swipes a list) is on it at every moment: it goes by the SAME curve as what it holds, `ease` over the window `[0.12 (0.3 for a swipe), DRAG.end]` of the move (`windowEasing`), sampled on the move's eased clock (the drag branch of `prepare`); it was four linear keyframes on that already-eased clock, so it started late, ended early and trailed the knob. (2) Every Submit Rate is blue until it is submitted and gray after: the self rating's at the cursor's press (`submit`: ready / done); the peers' (`peerSubmit`, `sendPeers`, `PEER_SEND`) blue from the moment their cards are there (even before a knob has moved), and when the last peer slide has their ratings in, each is pressed in turn (no cursor: they rate on their own devices; it dips and the colour snaps) and turns gray; the slide holds long enough to see it (`move + PEER_SEND.total`).
  **The board to the mission's rating (the user, 2026-10-13: "the mission shouldn't change its position, why it came here, just fade out the tablet and keep the mission in it's right position and then after tablet completly fade out zoom in on it"):** the slides where the card is lifted out over the dimmed board (the card travelled to the middle) are not played; the board goes to the rating in ONE move (`fadeThenZoom`, `TABLET_FADE`: 2.4 s). First half: the tablet fades out (and the first words with it) while the card stays exactly on its place in the Closed column (the lifted copy is drawn over its own card, `liftSpan`); second half: the tablet gone, the card zooms to its place in the rating, easing in and out (`liftKeys(..., settle = false)` under `windowEasing(TABLET_FADE.share, 1)`: no lift, no overshoot), and the rating's words are written. The Pop up clip in the Animations line still lifts the card as it did (it does not go on to a rating). **Test it by PLAYING from 0:00, not by jumping to a time:** the first slide of a video comes in (a little small and faint, `intro`: `setFade` / `setSize`), and the move into the rating is made ready while it is still coming in; the card on the board was measured faint, `liftSpan` found no card, and the fallback (a copy growing at the left, the board's own card fading with the tablet) played, but only in a real play (a jump to a later time had the board settled and looked right). `settled(stage, measure)` now measures the board as it will be once its entrance is over.
  **Anything the clock moves, resizes or fades belongs in `fadesAt`, not in `pensAt` (the user, 2026-10-13: "the green guy review goes down for a split second if I play the video, but if I drag the timeline I don't see this glitch"):** a move is got ready AHEAD (`prepare`, in the first pictures of the previous slide's hold) and reads the outgoing slide as it is then, except for what `fadesAt` sets: `prepare` puts that in its end-of-hold state first (`fadesAt(A, 0, null, 'done')`) and back to the clock after. The peer cards' pop (`--sb-pop`: 14 px low, 94% size, faint, until the connector reaches them) was set in `pensAt`, so the move into the next slide began from the card as it was before it had popped and slid the next slide's card up from 22 px too low: a dip only a real play showed (a drag of the bar prepared the move with the slide at the end of its hold). It is in `fadesAt` now (the `peerFlow` block). To see a glitch like this, record the thing's position every animation frame while PLAYING from a few seconds before it, not from just before it, and compare with a scrub.
- **The tablet in every video, the rating, Submit, the report (the user, 2026-10-13; the slides are not touched, the videos play them differently):**
  - **Whenever there is a tablet it is the one of the 6th slide of the Scratch line** (`tabletFit`, `TABLET`: its frame 1220 x 851 at the left, 25 from the top, over the edge of the gray plate; the words have what is left at its right, 20 px margin). Not a tablet that is zoomed into (it goes past the slide) nor one that has no words' side (that is centered). What is not a tablet (the web report) is still filmed from further back (`fitArt`). The photo's file name under a picture (`.iq2-m-file`, barely visible blue text) is not shown in videos.
  - **A closed mission lifted out of the board does not jump** (Emphasis → Self-rating): the tablet fades while the card goes to its place in the rating layout, in one move (`profileMove` 1.3 s of the item, the "alone" slide between them is dropped); the card still glides once because it is at another place in the rating layout than on the board.
  - **The rating slider goes over every word** (Poor, OK, Good, Great, Excellent: `RATE_LABELS`, `followRate` in `showMove`): the knob is dragged slowly (`RATE_DRAG`) and the word under it changes as it passes, it does not stop on each.
  - **Submit is blue before the click and gray after it** (`x.submit` = `ready` | `done` in the director, a class on the stage in `build`), in Self-rating and Peer ratings.
  - **No blink when the cursor comes** (Business Proofs, the web report): the `~words` slide the director splits in two had `intro` twice, so the art faded out and in when the cursor arrived (`x.intro = false` in the split).
  - **Business Media in the menu: the yellow rectangle, a little bolder, a little bigger, all growing with the hover (the user, 2026-10-13: "highlight business media using the yellow rectangle, and bold it a tiny bit, like if it's 400 make it 600 weight with a smooth thickening transition, and make the font size slightly bigger like by 2 px but only on hover with a smooth transition, not a static change"; this replaces the blue tint of the same day, "remove the bolding on business media, just highlight it").** A row of `.bn-menu-item` that the cursor rests on (`setStroke`, the `.bn-menu-item` branch) gets an `<i class="sb-row-mark">` inside it (the demos' yellow rounded outline, `#ffc800`, 5 px, at the row's size and 10 px wider each side: Storyboard.css), its opacity, the label's `font-size` (+2 px of its own 14.2 px) and its text stroke all following the same smoothstep over the hover's `fade` (0.55 s), none of it before the cursor is there; seeking back puts it all back. The weight is a **text stroke, not `font-weight`**: Montserrat is loaded at 500, 600 and 700 only (the menu's 400 is drawn as 500), and a font has whole weights, so `font-weight` would jump half way. `0.021em` of stroke has the ink of a real 600 (measured on a canvas, 477 against 477 px of ink for "Business Media" at 15 px, the 500 being 381): `ROW_HOVER` in `storyboardPlayerDom.js`, said again in `PROFILES.managers.hover.row` (`size`, `weight`). Only this video (the one with `hover` in its profile) has it.
  - **The web report's tour is one scroll** (`PROFILES.report.scroll`, 3.4 s, easing in and out: slow, fast, slow), the words over it.
  - **The report does not scroll back up between "Touring the report" and "Who performed" (the user, 2026-10-13: "sometimes the scrolling goes up and down when playing the video, it doesn't show up when I hold the timeline and drag it").** A move is got ready AHEAD, in the pictures of the hold before it (`prepareAhead`), and `morph` takes the old slide's inline styles as where each thing goes FROM. The list that is scrolled by the time (`driveScroll`) was, in those first pictures of the hold, still at the top of its scroll, so the move into the next scene began with the list there and scrolled it down again (a jump of 691 px back to the top at about 8.1 s, then down over half a second) — only when playing, because dragging the bar gets the move ready at the moment it is shown. `prepare` now puts the driven lists of both slides where they are WHEN THE MOVE STARTS (`timeline.items[b].start`) before it measures and makes the animations, and puts them back to the clock's now when it is done (else the one picture shown right after would flash the end of the scroll). Checked by playing the video in real time and reading the list's `translateY` every picture: 3 of 3 plays had the jump before, 0 of 4 after.
  - **The dashboard is as big as the tablet, over the edge of the plate (the user, 2026-10-13: "make the dashboard bigger like what we did with the tablet in previous videos, where it sticks out of the dark gray right side area and big enough").** The web report (`.iq2-report`, the root of its art layer) goes through `tabletFit` like a tablet (`bigDevice`: the report if the slide has it, else the tablet's bezel; it was filmed from further back, 83%, by `fitArt`): it is as wide as the tablet's frame is SEEN (`REPORT`: x 40 to 1172 of the 1600, the iPad's photo has an empty margin round its frame, the report has none), on the tablet's middle line, never taller than the slide less 40 px each side, with its cursor and outlines scaled with it; the words have the room at its right (`spreadWords`, the report's right edge).
  - **The mission video opens on the card and opens it at once; instructions, alert and link have one beat (the user, 2026-10-13, on "The mission: instructions to video proof": "expand the mission as soon as the video starts and make the first sentence about instructions just two sentences so brief ... instruction alert and link should have same timing, and make them stay longer, highlight then write on the right, keep it for like .7 seconds and then move on, so 3 seconds for writing and highlighting and 0.7 seconds for holding it").**
    - **The words:** the instruction slides (`instructions:2` to `:4`, through `scripts/storyboard.mjs text`, then `move` to keep the box's middle on y = 450: a retyped box changes height) say **"Add Instructions. / Reinforce Standards."** — two short sentences, two lines like the alert and the link (it was "Within Each Mission Instructions Can Be Included To Remind About Standards", four lines). The second line is kept short on purpose: the video's words box is about 380 px wide and "Remind About Standards." wrapped to a third line.
    - **The opening** (`PROFILES.mission.open`, `openCard`): the first slide is the mission as a card with NO words (they were written beside it for 3.6 s before the mission opened): it comes in over `pop` (0.4 s) and the move into the next slide, the mission opened (Mission Details), takes `expand` (0.8 s), starting at once. The words and the highlight of the instructions are written after it.
    - **One beat** (`PROFILES.mission.beats`, `beatsOf`: the scenes `instructions`, `alerts`, `links`; `seconds: 3, hold: 0.7, fade: 0.35`): once the move into the scene is over the highlight comes in (0.35 s), THEN the pen writes, and highlight and words together take 3 s (the pen's speed is made to fit each text, 2.6 s of writing: `cps = letters / 2.6`), then the scene stays 0.7 s. So each of the three is its move + 3.7 s (4.5 s with the opening's 0.8 s move, 4.2 s with the usual 0.5 s). It needed the timeline to take a pen start of its own (`penAt`, seconds after the move; `penStart` in `lib/storyboardPlayer.mjs`) and the highlight's own lead and fade (`lateLead`, `lateFade`): until now the pen touched during the first half of the move (`WRITE.early`, "don't keep the right side empty") and the highlight came after it; here it is the other way round, so the right side is empty from the old words going to the highlight being in (about 0.6 s).
    - **A bug found on the way, in every video with a card that comes in at the start:** the move into the next slide is got ready AHEAD (`prepareAhead`) from what the slide it goes from looks like, and the fades that go by the clock (the opening card coming in, an outline fading in, the cursor's fade at the end of a click: `fadesAt`, taken out of `pensAt`) were read as they were at that moment, in the first pictures of the hold — the card half faded, so the move began with it faint (a flash), an outline not yet in read as not there. `prepare` now reads the slide it goes from as it is at the END of its hold (`fadesAt(A, 0, null, 'done')`) and puts it back to the clock when it was on show (the same trap as the scroll and the peers' connector above; the other two parts of `pensAt`, the pens and the clips that play, are not touched). Checked in a real-time play of the opening (the card's opacity: 0 → 1 in 0.3 s, never down; each scene's old highlight goes, the new one fades in, the words come after it) and with `node scripts/storyboard-qa.mjs cuts` (below).
  - **The peers' ratings: the purple connector is drawn out of the mission like a trim path, and the peers' faces wait for their Submit (the user, 2026-10-13, on "The tablet, the mission, the ratings": "don't show the avatar in mission until it hits submit, fix the purple line to be connected here, it connects afterwards but it didn't connect before, also make it has an animation like trim path in After Effects, where it smoothly goes from mission to rating 1 then rating 2").** The slides keep the connector as the demo had it when each was taken (the bracket as far down as the demo had got: the first slide's did not reach the second card's tick, the second slide's did, so it "connected afterwards"; the cards half in; both peers' faces already on the mission). The video draws the scene by its own clock instead (`peerDraw`, `PEER_DRAW`; the first slide of the scene is `peerFlow: 'draw'`, the rest `'drawn'`): once the move into the slide is over, one head runs along the path (the line out of the mission, down the bracket to the first card's level, its tick, on down to the second card's, its tick: 365 px of the layout's own, 1.5 s, smoothstep, so it eases in and out), the bracket is always its full height (294 px), and each card pops (0.35 s) as the head gets to its tick. The faces on the mission (`.chip-rating[data-sb-rater]`, tied to their card by who they are) are not there until that peer's Submit Rate is pressed (`PEER_SEND`), then pop over 0.3 s (the self rating's face still comes with its own Submit, as before). It is all **custom properties set by the clock** (`--sb-out`, `--sb-trunk`, `--sb-tick`, `--sb-pop`, `--sb-av`) that the rules at the end of `components/Storyboard.css` turn into `clip-path` / `opacity` / `transform`, never the elements' own inline styles: a move is got ready AHEAD (`prepareAhead`) from the inline styles of the slide it goes from, and a half-drawn line in them would have been taken as where the next slide goes from (the same trap as the report's scroll above). The first slide of the scene is held `PEER_DRAW.total` (2.3 s) after its move for the drawing (it was 1.7 s: the video is 0.6 s longer). Checked frame by frame (the properties at 14.8 … 19 s) and in a real-time play: every series only goes up, nothing flashes.
  - **Who performed and Date & time: 2 seconds longer, and a slow, smooth pan between them (the user, 2026-10-13: "add 2 seconds to who performed and 2 seconds to date & time, make transition slower and smoother, a stop a bit then move").** `PROFILES.report.scenes` (`performer: {extra: 2}`, `timestamp: {move: 1.8, wait: 0.4, extra: 2}`): `extra` is seconds added to the last slide of the scene once all of it is there (`tune.extra` in `timelineOf`: Who performed 1.5 → 3.5 s, Date & time 1.66 → 4.8 s with its longer move); `move` is the move into the scene's first slide (the report going sideways to the Date & Time column, it was 0.5 s), of which the screen **stands still for `wait`** (the old outlines and words go) and then goes, easing in and out over the rest (`info.still`, the `wait` of the morph in `prepare`: the new screen is there from the first moment at the place of the old one and its parts move after `wait`; **no dissolve** — the click's dissolve was tried and showed two reports at once for 0.2 s). The scenes before are not moved: only what comes after Who performed is later.
  - **A yellow outline around one line of text has the text in the middle of it**, side to side and up and down (`PROFILES.report.centerMarks`, `centerMarks`: measured on the words, the outline is moved, grown only if the words do not fit with 6 / 3 px around).
- **The words (the user, 2026-10-13, second batch: "make text 45 size and center it between tablet and right side", "show text on the right as soon as you highlight, maybe highlight after showing the first word", "don't keep right side empty, always fade out and show first word right away", "in video proof don't scroll up too much", then "fix this spacing to always be like this on all of them"):**
  - **45 px, 380 wide, in the middle of the room at the right of the art** (`WORDS`): the room starts where the tablet's frame is SEEN to end (the iPad photo has an empty margin at its right: `DEVICE.right`, 1173 of the 1220 box), not at its box, so the words are centered between the tablet and the right side; the box's own padding is outside the 380 (`bubblePad`). With no tablet the same width is centered in the dark side.
  - **The pen touches as soon as the old words are gone** (`penStart` in `lib/storyboardPlayer.mjs`: half the move + 0.05 s, the first frame 0.15 s), the new words are there at full strength from then (`'pen-in'` fade: no faint first letters), so the first word shows right away.
  - **The right side is never empty** (the pass "the right side is never empty" in `directorOf`): a slide with the software and no words (the outline that comes before its words, the cursor clicking before the words come) is played with the words of the next slide that has them (the last ones stay when none come); a slide that is only the outline in front of the next one's words (same screen) is not played. The outline comes after the first word (`late`, 0.25 s after the move). This replaces "Knowledge Is Readily Accessible is written only after Onboarding is opened" (2026-10-09).
  - **Video proof** (`PROFILES.mission.showStep`, `keepStepInView`): the list of the mission is not scrolled so far that the first words of its last step ("6. Is the equipment working properly?") are under the header that stays at the top: the list is put back down (the header the other way) so they have 18 px of room.
- An error in the video never takes the board down (`render` catches it). Looking frame by frame in development: `window.__sbScripts[title]` (the script)
  and `window.__sbSeek[title](seconds)`.
- **The proof checkpoints are not in the video (the user, 2026-10-12: "remove this part from the video", the slide "Photos or videos can be taken within missions, they are not stored on the device and cannot be used in future instances")**: the line "Photos and videos: the proof checkpoints" (`capture`) stays on the board, the mission video does not play it (`VIDEO_RUNS` in `lib/storyboardVideos.mjs`: put `'capture'` back before `'photo'` to play it again).

## The video editor (the user, 2026-10-22)

First: "make it like figma in terms of slides, the videos I should be able to open like a video editor when I double click a video". Then: "the video
editor should be like after effects in terms of scroll in video, press doesn't play it selects, all elements should be editable, and I can apply to all
... the background the text everything should selectable, I should be able to add images ... timeline should be like after effects timeline", and
"most importantly, is a shape tool, shapes, keyframes, and optimization where I can ask you to edit on the fly". Asked: an element's **look goes to
every slide of the video, its place is the slide's**; the timeline is **layers and bars, the video's own timing fixed**; a picture added is **a new
layer of the video**. The slides on the board stay as they are (Figma's way).

- **Opening.** Since 2026-10-30 (the user: "double clicking should let me edit it without changing how it was, and without opening the video editor ... the video editor should open if I right click
  the video"): a **right-click** on any video (the player at the end of a run, a cell of a line of videos) stops it and opens the board's menu, whose first item, **Open in video editor**, opens it
  at the second it was on (`onMenu` of `StoryboardPlayer`, `openVideo` / `vEdit` in `Storyboard.jsx`; the menu is "A video's right-click menu" below). A double-click on the board retypes a text in the video
  again. Esc (with nothing picked), **Board** or the cross closes the editor.
- **The layout** (`components/StoryboardVideoEditor.jsx`, `.sb-ve-*` in `Storyboard.css`), over the board at the left of the sidebar: the top bar
  (Board, the **tools**, the title, Undo / Redo, close), the **viewer**, the transport, the **timeline** (300 px). The board's **sidebar is the
  inspector** of what is picked.
- **The viewer (After Effects' composition panel).** The video's 1600 x 900 picture (the same `StoryboardPlayer`, `editor`: no handlers of its own,
  driven by `api`) zoomed and panned: the **wheel zooms around the pointer**, Shift + wheel pans sideways, the **middle button, Space held or the Hand
  (H) pans**, the menu at the bottom left (Fit, 25 to 400 %), Ctrl + / − / 0. **A press picks, it never plays** (Space plays): in this order
  - a **layer** of the video (`layerAt`, its turn counted): picked, dragged to move (Shift: on one axis), its 8 handles resize it in its own axes
    (Shift: keeps its proportions), the round one above turns it (Shift: by 15°); one step of Undo a drag;
  - a **color part** (an outline, a connector, the plate, the gray side) or the **words**: the video's inspector with that section (`api.pick`,
    `lookTargetAt`); the **background** where nothing else is;
  - an **element of the slide on** (the whole asset; **Ctrl: the deepest thing there**): picked as the board's selection, so the sidebar is the
    asset's own inspector; dragged it moves **on that slide** (`setMove`). Its look (fill, stroke, opacity, effects, text) goes to **the same element
    on every slide of the video** (`setLook` in `Storyboard.jsx`, `sameInVideo`: the same key, else the same name and path); its turn stays the slide's.
    **Apply to all** (under its inspector) gives that look to **every element of its name on every slide of every board**: `looks.layers[name]`
    (`setLayerLook`, lib/storyboardEdits.mjs), copied to every board's file like the other shared looks, put on by `applyEdits` before a slide's own
    styles (each slide's root carries `data-sb-name`, `frameHtml`); the video's own copies are taken off. A part of an element is not shared (its
    path differs from board to board).
  The video is held where its slide is all there before something is picked (the picture can only be picked on a still).
  A **double-click** retypes a text of the slide (the text editor, as before), a text layer in place, or lights a color's section.
- **Resizing anything, After Effects' way (the user, 2026-10-22: "look for keyframes keep them to code, but ... if I want to resize object it should apply, so
  add resize to all object same way after effects has it"; asked: "every slide of this video").** An element of a slide picked in the picture has handles: a UI
  element by its corners (it keeps its proportions), a picture or a box by all eight (a picture keeps its proportions unless Shift, a box only with Shift); it grows
  from its middle (the anchor point). The size is the VIDEO's: `frames[id].vscale[key] = [fx, fy]` on every slide of the video the element is on (`assetOps.resize`,
  `sameInVideo`), put on over the video's own layout (`applyVideoScale` in components/storyboardPlayerDom.js; the tablet's fit would undo a size given to the slide)
  and taken off at the next layout; the slide on the board is not touched. The inspector shows "Size in this video" with − to give the element back the video's
  size. The video's own movement from slide to slide (its keyframes, in a way) stays the code's.
- **The motion path of what is picked (the user, 2026-10-22: "make the keyframes actually show the selected layer position line, and I should able to change it. ctrl+pagedown or up
  should skip to keyframes of the selected layer").** Over the picture, After Effects' way: a line through where the picked thing is at each of its keyframes, a square at each (the
  one now filled). A layer of the video: its position keyframes (the line follows its eased path). An element of the slides: where it is on each slide of the video it is on, its middle,
  measured by the video on a slot of its own that is never shown (`measure` in components/storyboardPlayerDom.js; a few slides a picture, kept until the slide or its edits change).
  Dragging a square moves it there (Shift: on one axis): a layer's position at that keyframe, an element's place in the video on that slide (`vmove`, stage px over where the video lays
  it out, over the tablet's fit too; `setVideoMove`; `vmove <frame|line> <asset> <dx> <dy>` in the CLI; the slide on the board is not touched; a square moved on one slide alone makes the element go there and back as the video plays: to hold it still give all its slides the same `vmove`); a click on it does not move the time; the square of now is drawn over the others, and a square of another time that is under the picked thing itself leaves the press to the thing (dragging it then makes a keyframe now, as in After Effects). A picked element of the slides stays picked when the video is held on another slide it is on (the same element there). An element dragged on the picture or nudged is moved the same way (its
  place in the video on that slide). The inspector shows "Place in this video" with − to give it back the video's place on every slide. **J / K** (the user, 2026-10-22: "use j and
  k instead"; Ctrl+Page Up / Down are the browser's) and the two ◂◆ ◆▸ buttons of the transport go to the keyframe before / after of what is picked: a layer's keyframes, or the
  slides an element is on. The line shows as soon as a layer is picked (the user, 2026-10-22: "make sure the line of the position should show up in the canvas of the video on
  selecting layer"): a layer with no position keyframe has its square where it is now (dragged: it moves, with no keyframe); an element of the slides is measured while the video
  plays too.
- **The line is where it really goes, picking never moves the time, and what is picked stays picked (the user, 2026-10-22: "when I try to select layer to see the line of its
  movement, I don't see the line ... it jumps the timeline head ... I don't want it to move the playhead ... even though I move the playhead, it should keep the selection").**
  - The line of an element of the slides is its real path as the video plays: the glides, scrolls, zooms and the cursor's trips between two slides too. It is measured on a copy
    of the video that is never seen, off the page (`track` in components/StoryboardPlayer.jsx: closely while it moves in, every quarter second while it is held; a few times a
    picture; between two slides the one more seen counts). It grows dashed while it is measured, then it is solid, with a dark edge so it is seen over the white software too. It is
    kept until the video or its edits change. Its squares are still where it rests on each slide, to drag.
  - Something that never moves (a panel, a tablet: its points all in one place) says so by its point: "It does not move in this video". A layer with no position keyframe says
    "No position keyframes".
  - A press never moves the time:
    - in the picture, what is on it now is picked, held or between two slides (`onScreen` in the engine);
    - a row or a bar of the timeline: its element on the slide on now, or the first one it is on;
    - a keyframe diamond, or a square of the motion path.
    J / K go to the keyframes.
  - The box of an element of the slides is drawn on whichever slide shows it now (`elementIn`, by its row): it stays on while the video plays, is scrubbed or is between two slides.
    It goes only where the element is not on the picture. The pick itself stays until another press.
- **Undo (the user, 2026-10-22: "undo sometimes doesn't work").** The color picker kept every key to itself while it was open, Ctrl+Z / Ctrl+Y too: they go through to the board now
  (`ownKey` in components/StoryboardPanel.jsx). And the video's inspector reads the look it shows from the picture, which is drawn again after the board's edits change: each video says
  when it is drawn again (`onDrawn`) and the inspector of the video picked is drawn again after it, so after Undo it shows what the video shows. Then ("still doesn't work, the jk nor
  ctrl+z when I move something accidentally"): a field of the sidebar used before kept the keyboard (the picture's presses do not take it), so J / K went into the field: a press in
  the editor that is not in a field takes the keyboard out of it (`takeKeys`); and Undo / Redo are the editor's own first of all (a capture on the window, `undoKeys`: Ctrl+Z,
  Ctrl+Shift+Z, Ctrl+Y), but a text being typed (in the picture, a layer's words, a name or a value of the timeline) keeps its own.
- **A reload keeps the editor (the user, 2026-10-22: "when I refresh the video editor, it should keep timeline head where I leave it, and I should be still in editor").** The video
  open in it and the second it is held at are kept in this browser (`storyboard:editor:<board>`, written when it opens and each time it is held, taken off when it closes); once the
  board is loaded again the editor opens again there.
- **Guide lines (the button by Undo / Redo on the board and in the editor's top bar, Shift+G; kept in this browser).** Thin blue lines across the slide, like
  Figma's: through where the tablet's frame ends (the web report's edge), the four edges of the words, and the gray side's edge on a slide with no tablet
  (`guidesOf` in components/storyboardDom.js). On the board over every slide drawn, in the editor over the picture while the video is held.
- **The gray side of a slide with no tablet (the user, 2026-10-22: "for tablet view the right side gray area is good, but for other views, the right side area
  should be as smaller as from tablet right side of the frame till the end of the slide ... gray right side get smaller to the point where the text is centered
  horizontally"; asked: videos and board slides).** Its left edge goes to `PANEL_EDGE` (x 1172: where the tablet's frame is seen to end in the tablet's slides)
  and the words go to the middle of it, x 1386, where they are in the tablet's slides; the art stays where it is (`narrowPanel` in components/storyboardDom.js:
  after the slide's edits on the board (`FrameArt`; not the lines Scratch and Fonts), after the tablet's fit in a video (`layoutSlot`, the words centered by
  `spreadWords`)). A slide counts as the tablet's when it shows a whole tablet or the web report (`deviceOf`); a zoom on a part of one does not. The gray side is
  moved, not changed: its right part goes past the slide's edge.
- **Black behind bare software (the user, 2026-10-22: "make all video that has no tablet, no frames like mobile just UI or mobile UI without a frame, make their
  background black behind the UI, not behind text").** In every video, a slide whose software has no device's frame round it (no `.tbl-tablet`, `.ph-phone` or
  `.sim-device` shown: a mission's details, a card, a web page) has its plate black (`blackPlate` in components/storyboardPlayerDom.js, undone at the next layout);
  the gray side of the words stays, and a slide with no software (a title) is left alone. Then (the user, 2026-10-22: "on all videos/slides in all boards") the slides
  on every board too (`blackPlate` in components/storyboardDom.js, shared; on the board in `FrameArt`, not the lines Scratch and Fonts, which no rule changes). Software counts while it is faded out (a card that comes in starts at opacity 0: its first slide went gray, "sometimes it shows up gray at the beginning"), and on the board while its slide is still off the screen (`checkVisibility`, not its boxes). Checked on Improved Quality, Standardizing Enterprise, Live Oversight and Reactive Training: every slide with bare software black, every one with a tablet or a phone as it was.
- **Tools** (the top bar): Selection V, Hand H, **Rectangle R, Ellipse E** (drag to draw, Shift: a square / a circle; a click: one of a usual size),
  **Text T** (a click: a text layer, typed in place), **Image I** (or drop / paste a picture: uploaded like a picture on a frame, as big as fits in
  640 x 400, in the middle of the picture). A new layer is on screen **from now to the end of the line it is in**, and is picked.
- **The layers of a video** (`lib/storyboardLayers.mjs`, pure; drawn by `components/storyboardLayers.js` in EVERY player of the video: on the board,
  in a cell, in the editor): `edits.layers[<video title>] = {items, at}`, items from the back to the front, `{id, kind: rect | ellipse | text | image,
  name, from, to, x, y, w, h, rotation, opacity, fill, stroke, strokeWidth, radius | text, font, size, weight, color, align | src, hidden, locked,
  keys}`. **Keyframes are After Effects'**: a keyframe holds the properties it sets (x, y, w, h, rotation, opacity); a property is animated once a
  keyframe has it (the stopwatch), eased in and out between two (or `linear`, `hold`); a change at a time on an animated property makes or changes the
  keyframe there (`setLayerAt`), on another changes it for the whole layer. Merged by the newer `at` per video.
- **The timeline (After Effects').** One scroller, the names stuck at the left, the ruler at the top (press or drag it, or an empty part of a track,
  to scrub; Ctrl / Alt + wheel zooms the time around the pointer; Shift + wheel scrolls it; the slider and Fit). Rows, the front first:
  - each **layer**: eye, lock, the twirl, its label color, its name (double-click: rename); its **bar** (drag: move it and its keyframes in time;
    its ends: trim; snaps to the playhead and the slides' starts) and its **keyframes ◆** (click: go there and pick it, Delete takes it off; drag: move
    it). Twirled open: **Position, Size, Rotation, Opacity**, each with the **stopwatch**, its values in blue (drag sideways or click and type), ◂ ◆ ▸
    (the keyframe before, one now / off, after) and its own keyframes;
  - **From the slides**: one row per element of the slides (by name), a bar while it is on screen and a dot where a slide of it starts; the eye hides
    it **in this video** (`hidden` on its slides); a press picks it on the slide on (or the first slide it is on);
  - **Slides**: their pictures and board numbers, the one on screen outlined yellow; a click goes there, a double-click to that frame on the board.
- **The inspector of a layer** (`layerPanel` in `Storyboard.jsx`): its values at the editor's time (Position X Y, Rotation, Layout W H, Opacity, the
  corner radius), each group with a ◆ (blue: animated; yellow: a keyframe now), Fill (the paint picker) and Stroke for a shape, the words / font /
  size / weight / align / color of a text, Replace the picture, In / Out (seconds), its keyframes with their easing (Easy ease, Linear, Hold) and −,
  Duplicate, Bring forward, Send backward, Delete.
- **Keys** while the editor is open (the board's own wait; Undo / Redo / Delete of a connector line go through): Space play, V H R E T I, ← → ↑ ↓
  nudge what is picked (Shift 10) or ← → the slide before / after, **Page Up / Down a frame (Shift: ten; the user, 2026-10-28)**, Shift + ← → a second, `,` / `.` or Ctrl + ← → a frame (1/30 s), U / P S R T E show properties (see "The timeline like After Effects'"),
  Home / End, J / K the keyframe before / after, [ / ] the picked layers start / end now (Alt: trimmed there), B / N the work area starts / ends now,
  Ctrl+A all the layers (Ctrl+Shift+A none), Ctrl+C / X / V, Ctrl+D duplicate, Ctrl+Shift+D split at the playhead, Ctrl+] / [ forward / backward
  (Shift: front / back), Delete (the keyframes picked first, else the layers), F9 easy ease, Ctrl+Alt+H hold, Ctrl + / − / 0, ? the shortcuts, Esc (the
  menu, the shortcuts, the keyframes picked, the tool, then the pick, then close). The **?** button in the top bar lists them all over the picture.
- **Like a video editing software (the user, 2026-10-26: "make the video editor, much more smoother with more features like a video editing software,
  like multiselection etc.").**
  - **Several picked at once.** The selection is the one pressed last, with all of them in `group` (`{type, id | frame, key, name, group: [...]}`; the
    inspector and the motion path are the one pressed last's, a move, a nudge, Delete, Copy… are all of them's). On the picture: **Shift + click** adds or
    takes out (a layer or an element of the slide); **a rectangle** drawn from the plate, the background, the gray side, an outline or outside the picture
    picks the layers it touches and the elements of the slide on it touches (not a backdrop nor the words: `assetsIn` of the player's api; Shift: adds);
    **Ctrl+A** all the layers. A press on one of several without dragging leaves that one alone (Figma). On the timeline: **Ctrl + click** on a name adds or
    takes out, **Shift + click** a run from the one picked last; the rows of the slides the same.
  - **What is done to them.** Dragged on the picture they all move (layers and elements of the slides, ONE step of Undo: `layerOps.changeMany` and
    `assetOps.placeMany` with the same `merge`); the arrows nudge them all (`assetOps.shiftMany`); several layers have the box round them with handles that
    **scale them all** from the side across (Shift: proportions; elements of the slides in the group: no handles); each one picked is outlined dashed.
    The sidebar shows **"N picked"** (`groupPanel` in Storyboard.jsx): **Align** (left, centers, right, top, middle, bottom: to the box round them all) and
    **Distribute** (3 or more: the same room between each), their opacity, Duplicate, Split at the playhead, Bring to front, Send to back, Hide / Show,
    Delete (`veActions`, filled by the editor). A single layer's inspector aligns it to the picture.
  - **Copy, cut, paste** (Ctrl+C / X / V, the right-click menu): the layers picked, kept for the page and in this browser (`storyboard:ve-clip`), so they
    paste into **any video of any board, at the playhead** (the first of them starts now, where they were on the picture). A picture in the clipboard is still
    added as an image layer.
  - **Split at the playhead** (Ctrl+Shift+D, After Effects' Split Layer): the layer ends there and its copy starts there just above it, with the same keyframes
    (`splitVideoLayer`). **[ / ]** move the picked layers so they start / end now; Alt+[ / Alt+] trim them there.
  - **The stacking**: drag a layer's name up or down the timeline (all the picked ones go together, a blue line shows where; `orderVideoLayers`), or
    Ctrl+] / Ctrl+[ (Shift: to the front / back) for all of them.
  - **Keyframes picked together**: Shift / Ctrl + click on the diamonds, or a rectangle drawn on an empty part of the layers' tracks (a click there still moves
    the playhead; the ruler and the rows of the slides still scrub). Dragged, they all move by the same time (`shiftKeys`; a row of the twirl moves only its
    properties); Delete takes them off (`removeKeys`); **F9** easy ease, the right-click menu Linear / Hold (`easeKeys`). Bars of several layers picked are
    dragged together too.
  - **The magnet** (the button by the guide lines, on by default, kept in this browser: `storyboard:ve-snap`): what is dragged on the picture is taken by the
    picture's sides and middle, the slide's guide lines and the other layers' sides and middles, a red line showing where (`snapBox`); on the timeline bars,
    trims and keyframes are taken by the playhead, the slides' starts, the work area and the other layers' ends and keyframes.
  - **A right-click menu** on the picture, a layer's row or bar, a keyframe: Cut, Copy, Paste, Duplicate, Split, Delete, the stacking, start / end at the
    playhead, Hide, Lock, Select all; on keyframes: Easy ease, Linear, Hold, Delete.
  - **The transport**: the **loop** (plays the work area round and round, or all of the video; `setLoop` of the player's api), **B / N** set the work area (a
    blue band on the ruler, its × takes it off), the **speed** (0.25× to 2×: `setRate`), a frame at a time, and **a time typed in** (click the time: 1:08.4 or
    68.4).
  - **Smoother.** The picture pans and zooms without drawing the editor again (`viewRef` moves it at once, the React `view` follows a moment after; while it
    moves it is on a layer of its own, `.sb-ve-comp.is-moving`); a mouse's wheel **glides** to its zoom, a trackpad follows the fingers; Fit, the zoom menu and
    Ctrl + / − / 0 ease there in 0.2 s. The video itself is not drawn again for a change of the editor's (`playerEl` is memoized), nor the rows of the slides
    (`slidesPart`); scrubbing hands the time to the inspector a few times a second, not every picture. The layer under the pointer is outlined before it is
    pressed (`hoverAt`).
- **The timeline like After Effects' (the user, 2026-10-28, with a picture of After Effects' timeline: "make all layers this way ... where I can move it, trim it, move frame by frame using page up and down. u to reveal all keyframes, have properties like opacity, effects and everything like after effects").** Not tested when it was written (the user's rule: nothing is tested until they say so).
  - **Bars.** Every row is a bar like After Effects': the layers in the color of their **label** (16 After Effects' colors, `LABELS`; a new layer has its kind's; click the little square left of the name, or right-click > Label color…, or the inspector's Blend and label; `layer.label`), a light top edge and a fine grain; the two ends show a notch to trim (drag them; the bar itself moves the layer and its keyframes in time, the playhead, the slides' starts and the other layers' ends taking it). **The elements of the slides are bars too** (Sea Foam, `SLIDE_LABEL`): they live on their slides, so they **cannot move in time**, but their two ends **trim** them: the element is not seen before / after (`edits.layers[title].spans[<its name>] = {from?, to?}`, `setSpan` / `spansOf` in `lib/storyboardLayers.mjs`, drawn by `drawSpans` in `components/storyboardLayers.js` each picture: `visibility: hidden !important` on the elements of that name outside the window; the faint outline stays where it was seen, "trim ×" on its row gives it the whole video back; a window that holds the whole row is no window). A window is kept with the video's layers (a change of a layer leaves it, `setLayers`).
  - **A frame at a time: Page Up / Page Down** (the user: "using page up and down"; Shift: ten), as `,` `.` and Ctrl + ← →; two buttons by the play button do the same (the slide before / after are ← → when nothing is picked, and their buttons). The time shows After Effects' timecode, **0;00;01;07** (hours; minutes; seconds; frames at 30 a second), and a time is typed in that way too (or 1:08.4, or 68.4).
  - **U reveals the keyframes.** **U** shows, under each layer picked (none picked: every layer), the properties that have a keyframe; pressed again it folds them. **U U** (twice, within 0.45 s) shows what is changed too (a turn, an opacity, every effect). With the **pointer over the timeline**, **P S R T E** show Position, Size, Rotation, Opacity and the Effects (Shift: adds to what is shown or takes it out; pressed again folds them); elsewhere R E T are still the tools, so a shape is drawn with R / E and a layer's rotation is shown with the pointer on the timeline. The twirl still shows everything. (`revealWith`, `pressU`, `KEY_GROUPS` in `components/StoryboardVideoEditor.jsx`; `animatedGroups`, `modifiedGroups`, `groupsOf` in the lib.)
  - **Properties and effects.** A layer's twirl shows Position, Size, Rotation, Opacity, then its **effects**: Gaussian Blur, Drop Shadow, Glow, Brightness, Contrast, Saturation, Hue Shift, Black & White, Sepia, Invert (`EFFECTS`; each is a CSS filter, applied in the order of the list: ↑ ↓ in the inspector). Add one with the **fx** button of the layer (or right-click > Add effect…, or the inspector's Effects +); an effect has its on / off eye, its name, ✕, and a row for each number with **the stopwatch, ◂ ◆ ▸ and keyframes like the transform's** (a keyframe holds `fx:<effect id>:<number>`, `fx:blur-1:radius`; `propsOf`, `FX_PROP`, `withBase`). A color (the shadow's, the glow's) is not animated. **Blend mode** (After Effects' modes: `mix-blend-mode`) is in the inspector (Blend and label). The inspector (Storyboard.jsx, `layerPanel`) has the same Effects section with the numbers and their ◆.
  - **From the command line** (an open page shows it within seconds): `vlayer-fx <video> <id> <blur|shadow|glow|brightness|contrast|saturation|hue|grayscale|sepia|invert> [number=v … color=#hex]`, `vlayer-fx-rm <video> <id> <effect id>`, `vlayer-key <video> <id> <s> fx:blur-1:radius=40` (a keyframe of an effect's number), `vlayer-set … blend=multiply label=lavender`, `vlayer-span <video> <element name> <from s|-> <to s|->` (`clear` gives the whole video back); `vlayers` lists effects, blend, label and keyframes.
- **A change in the editor does not freeze it (the user, 2026-10-27: "changing an option in video editor is super slow and tedious, like it freezes").** Each change used
  to draw again, behind the editor where nothing is seen, every slide of the video on the board (`FrameArt` builds the whole slide again: a look of an element goes to
  every slide of the video) and to make again every copy of the video on the lines of videos (the run's player and its shelves), then to measure the motion path of the
  element picked over the whole video again. Now:
  - **The board behind the editor is frozen** (`frozen`, `boardEdits`, `boardFocus` in Storyboard.jsx): its frames, its players and its cells keep the edits and the
    frame picked they had when the editor opened, and are drawn again once, when it closes. Only the frame picked in the editor follows the changes (the inspector
    reads its look from it). Do not hand the live `edits` to the board's players or frames while `vEdit` is open.
  - **The editor's video takes the changes as they settle** (`veEdits = useDeferredValue(...)`, `vePlayer`): the sidebar answers at once; a field scrubbed or a
    color dragged makes the video again with the latest value, not at every step of it.
  - **The motion path is measured again only once the changes stop** (0.7 s; the path it had stays meanwhile and is replaced when the new one is all there), and
    the timeline's rows of the slides are not drawn again when a change leaves them as they were (`rowsKept`).
- **Editing on the fly from the command line** (the page shows a change within seconds): `vlayers [video]`, `vlayer-add <video> <kind> k=v...`,
  `vlayer-set <video> <id> k=v... [--at s]`, `vlayer-key <video> <id> <s> [k=v...]`, `vlayer-unkey`, `vlayer-still`, `vlayer-order`, `vlayer-rm`
  (`node scripts/storyboard.mjs help`). For example, a yellow box that comes in from the left between 2 and 3 s on the Knowledge Base video:
  `vlayer-add "The tablet and its Knowledge Base" rect x=-400 y=600 w=360 h=120 from=2 to=8 fill=#ffec00`, then
  `vlayer-key "The tablet and its Knowledge Base" rect-1 2 x=-400` and `vlayer-key "The tablet and its Knowledge Base" rect-1 3 x=120`.
- `scripts/storyboard-text-qa.mjs` opens a video in the editor before it double-clicks a text (its picture put at 1:1, the window 1300 high).
- **Paths: the Pen, the points of a line, and the purple lines of the software as paths (the user, 2026-10-28: "make everything in video editor selectable even these purple
  lines, make them as a path that I can change the ends of it, like to a circle, arrows, change colors etc.. where each point is pointing, add a path tool to create a new one,
  change position of its points, delete them etc.. just like after effects").** Written and **not tested yet** (the user's rule: nothing is run until they say so): look at it first.
  - **A new kind of layer, `path`** (`lib/storyboardLayers.mjs`; geometry in `lib/storyboardPaths.mjs`, tests in `lib/storyboardPaths.test.mjs`): `points` kept in the layer's own
    frame (its box, turned about its middle; a box made bigger by its handles scales its points: `pw` `ph` are the size they were made at), each `{x, y, ix, iy, ox, oy, smooth}`
    (`ix iy` / `ox oy`: the handles in / out as offsets; none = a corner; `smooth` keeps the two in one line). `closed`, `stroke`, `strokeWidth`, `lineCap`, `lineJoin`,
    `dash` (solid, dashed, dotted), `fill` (a closed path's, a color), **`startCap` / `endCap`** (none, arrow, triangle, dot, square, diamond, bar; `capScale`; a solid head stops the
    line at its base) and **Trim Paths**: `trimStart` / `trimEnd` (0 to 1) are animated like Position (stopwatch, ◆, the group "Trim Paths" on the timeline, U shows it when changed).
  - **The Pen (P; over the timeline P is Position)**: a click is a corner, a click and a drag a smooth point (its handles pulled out), a click on the first point closes the path,
    Enter / Esc / a double-click / another tool ends it (Backspace: the last point; Shift: 45°). It is a new layer, purple 4 px, on screen to the end of its line.
  - **Points** (the path picked, Selection tool; `components/StoryboardPathEditor.jsx`, drawn over the picture, nothing of it is in the layer's file): a press on a point picks it
    (Shift: more) and a drag moves all that are picked; the handles of a picked point bend the line (Alt: one handle alone); **Alt + press** makes a point smooth or a corner;
    **Delete** takes the points picked off (a path left with fewer than two goes); **a double-click on the line** adds a point there (the curve kept: de Casteljau). The frame is fitted
    to the points again after each change (`refitPath`, the path staying exactly where it is on the picture, turned or not), except when its place, size or turn has keyframes.
    The inspector has Line (color, width, dash, cap, join), Ends (start / end shape, size, swap), Trim Paths, Points (closed, fill, all smooth, all corners, reverse).
  - **The software's purple lines** (the rating's connector `.iq2-line`, the sections' `svg.sec-flow-lines` / `svg.sec-rk-arrows`): **a click on one** (5 px near; Ctrl+click is the
    deepest element as before) turns it into path layers (`api.pick` returns `{type: 'connector'}`, `convertConnector` in the editor, `connectorGeometry` in
    `components/storyboardLayers.js`): the pieces that meet are chained into trails (`chainSegments`: a trail stops where three meet), each a path layer with the line's own color,
    width and arrow head, from when the slide is all there to the end of its line (chapter); the video goes to where the slide is all there first if the playhead was held while it moved
    in. The rating's connector that the video draws out of the mission (`peerFlow` `'draw'`) keeps that drawing: its paths get Trim End keyframes (0.15 s after the slide is in, 1.5 s,
    the mission first). The software's lines are not seen while such a path is on (`replaces` = their names, `connectorName`; `hideReplaced` each picture): **Delete gives them back**,
    the eye hides the path and the lines both. One step of Undo.
  - **Command line**: `vlayer-add <video> path points="100,100;400,100;400,300" endCap=arrow strokeWidth=4`, `vlayer-set <video> path-1 points=… startCap=circle dash=dashed`,
    `vlayer-key <video> path-1 1.5 trimEnd=0` then `… 3 trimEnd=1` (the line drawn in). Points are on the picture; `help` says the rest.

## The video's text editor (the user, 2026-10-14)

"Work on a video editor so that I can double click any text on any video and I should be able to change the text size, font, content, position, boundaries on the fly." **Double-click any text in any video** (the runs' videos, the Animations line's cells, both boards): the video stops on that frame, all there, the text takes the keyboard (type to change the words, as before: Ctrl+Enter or **Done** keeps, Esc drops the words) and the editor comes with it:

- **The box**: a blue frame round the text's box with **8 handles** (drag to change the boundaries: the sides a handle is on move, the others stay; a corner pulls two; at least 40 x 20 px) and a **grip** above it (and the frame's edges) to **move** it (Shift: along one line). A chat box is as tall as its words until a top or bottom side is pulled (then it has a height of its own; `H` empty is auto again).
- **The fields** (since 2026-10-21 in the sidebar, the video's inspector: `TextFields`; the user: "as an inspector on the right instead of popping up"; before, a toolbar floated over the video): the font, the size, the weight, the color, the alignment, the box's X Y W H, Reset and Done. Pressing them does not end the editing (the sidebar's Text is `data-sb-te`, like the box). **Since 2026-10-21 the look is this video's words' and goes to every video only with the inspector's Apply to all** (the Done = all videos / Make unique below is how it was before).
- It works on **any text**: the words of the chat box, a title, and a text of the software itself (a menu item of the tablet: its color, size, place; nested texts are addressed by their path, `layer/1.2`). A press anywhere else ends the editing (and does not play the video).

**What is kept, and where.** The words are the board's own (`texts`, as before: retyping in the video retypes the slide). **The look and the box are the VIDEO's only**: `frames[id].vtext[boxKey]` = `{font, fontSize, weight, color, align, lineHeight, letterSpacing, rect: [x, y, w, h]}` (`lib/storyboardEdits.mjs`: `setVideoText`, `mergeVideoText`, `cleanVideoText`, and `normalizeEdits`, so it is in the saved file, the export / import and the backups; it is not one of the `CHANGES`: a slide whose video text only is changed is not an "edited" slide, and the slide on the board looks the same). `boxKey` is the key of the text's box (a chat box's layer, else the element that holds the text). `rect` is the box's top left and size in stage px (h 0: as tall as its words) and is **absolute**: where the user put it, whatever the layout under it does. A text that has a look but no `rect` stays where the video laid it out, around the middle of its box (a bigger size grows it evenly). `setVideoText` gives the same edits back when nothing changes (no step of Undo). A drag, a run of the stepper's clicks, a typed number are **one step of Undo** each (`restyleVideo` in `Storyboard.jsx`: `commit` with a `merge` key per text and field).

**Done is for ALL the videos, Make unique is for one text (the user, 2026-10-14: "if I double click the text and change the font size and everything, it should change in the whole video and in all the videos, unless I press Done and make it unique, next to Done another button").** For the **words** (a chat box) the toolbar has **Reset · Make unique · Done**. What was changed in the editing (font, size, weight, color, align, line height, letter spacing: the *look*, never the place or the box, which are a text's own) is, with **Done** (or Ctrl+Enter, Escape, a press elsewhere, Enter in the text), the look of ALL the words of ALL the videos: `edits.videoText.words` (`setVideoTextKind`, `lib/storyboardEdits.mjs`; one record, with an `at` that says which copy is newer when two are merged), taken off the texts it was typed on, and put in the OTHER board's file too (`changeBoard` in `components/Storyboard.jsx`, as the Trash is). **Make unique** ends the editing with the change on this text alone (its `vtext`, on top of the shared look). The engine puts the shared look under every words box of a slide and the text's own `vtext` on top (`vtextOf`; a slide is drawn again when it changes, `slot.shared`). **Reset** puts this text back to the shared look (the video's own Montserrat 35 where there is none). Titles and the software's own texts have only Done and are always the text's own. The whole editing, its clicks and Done, is ONE step of Undo (`session`). **A number typed in a field is kept when Done is pressed**: pressing a button does not take the keyboard from the field, so the field never saw the end of the typing and the change was only shown (the video went back to what it was; `finishRef` in `StoryboardTextEditor.jsx` leaves the field first).

**How the video plays it.** `applyVideoText` (`components/storyboardPlayerDom.js`) puts the frame's `vtext` on the text **at the end of `layoutSlot`**, after the video's own layout (it has the last word over the video's Montserrat 35, `setWordsFont`, and the words spread over the right side, `spreadWords`): the look as the sidebar's own variables (`--sb-font`, `--sb-font-size`, ...: only what the text was given), the box with `sizeTo` (a chat box) or a width and height (any other text), then the box is moved so its top left is at `rect`. What it sets is saved first (`slot.vundo`: the style properties and data attributes it touches) and put back at the start of the next layout, so what is taken off comes back as it was. The fonts it uses are loaded on demand (`fontsOf` in `build`). **A caption that several slides show one after the other** (a scene's click after click) is changed **in all of them**, its look (`vtext`) and its words (`texts`), so it does not jump when the next click plays and the words typed are the words that play. `info.sameWords` (from `directorOf`) says which: the slides **joined** by the same chat box (the director shows one slide's chat box in the others, `carryLayer`, with the edits of the slide it came from: that **owner** (`x.owners`) is one of them, and it may be a slide the video does not even play: what is typed in a slide that only carries the words is overridden by the owner's, so the owner is where the words have to be kept), or one after the other in one scene with the same words (their chat boxes may have other keys: each gets its own). It is a union of those links (a group is every slide connected by any of them), so the first slide of a scene whose box has another key (the Knowledge Base's `words`, then `fading`) is in it too. The editor sends every one as a target (`onVideoText({targets, patch})`, and `onText({..., also})` for the words). The other texts are changed in the frame that is on.

**The engine's two calls** (`createPlayerEngine`): `textBox(key)` (the box as it is: `rect`, `look`, what the video gave it, `auto`) and `liveText(key, patch, after)` (a change put on the text at once, kept on the frame being shown, `slot.vlive`, until the board hands the frame down again with the saved edits). The editor (`components/StoryboardTextEditor.jsx`, geometry in `lib/storyboardTextEdit.mjs`, tested) asks `textBox` every picture, so the frame follows typing, a font that comes in, the board's pan and zoom. CSS: `.sb-te-*` in `Storyboard.css`; the editor is drawn inside the board's world (the handles keep their size on the screen: `--inv`, the zoom inverted) and the toolbar in a portal.

**Things that were found the hard way**: (1) the **keyboard leaves the text before a press on a handle is seen** (in headless Chrome the blur comes before the `pointerdown`), so a blur is judged a tick later (`ed.onBlur` in `StoryboardPlayer.jsx`: not while a handle is held, not while the keyboard is in the toolbar) and the text is given the keyboard back (`focusText`); (2) the non-cell player's screen has **its own stacking context** now (`.sb-pl-stage > .sb-pl-screen { z-index: 0 }`, as a cell's): the frames drawn in it have z-indexes in the tens and covered the editor's handles (compared with and without it, 10 pictures of 3 videos: the same pixels); (3) the + / − buttons read the text **as it is this moment** (`read()`), not what was last drawn, or quick clicks send the same number twice; (4) **retyping the words of a captured caption can move the director** (it drops the slides whose words are only the start of the next one's, `isTypingStep`, and shows a chat box from the slide it came from): the words are therefore typed in **every slide of the group and in the owner**, else the video went on saying the old words from the slide that was not changed (found by retyping in 7 videos: 6 held, the Knowledge Base's first caption did not until the groups were joined as above); (5) the board's sidebar covers the right of the screen when the board is zoomed so the video goes under it: a handle under it cannot be pressed (pan the video out from under it).

**Looking at it again** (the site running; the page's saves are blocked, nothing is written): a double-click, the toolbar, a drag, the saved payload, Undo, a cell video, a title, a text of the tablet, a `vtext` loaded from the file, the words of a caption several slides show: `node scripts/storyboard-text-qa.mjs [A,B,C,D,E,F,G,H]` (it exits 1 if a check fails).

## The video's inspector and the colors of every video (the user, 2026-10-21)

"Add also a way to edit everything like the colors of background, and it should apply to all of the videos in all the storyboard and all slides unless I press undo or I press make
unique and apply just like text." Then: "I would love to have it as an inspector on the right instead of popping up. Same thing for the text and everything. So basically, if I select a video,
it should show everything on the inspector when it comes to editing. But when it comes to the content itself, I can just double click and change the text on the video itself."

**Picking a video.** A press on a video (its picture, its bar, a cell of a line of videos) picks it (`onSelect`, `selectVideo` in `components/Storyboard.jsx`); a press on the board leaves
it. The sidebar is then the video's inspector (`videoPanel`).

**This video first, then Apply to all** (the user, 2026-10-21: "make sure it doesn't apply to all until I hit an apply to all button blue down in inspector, but first it should apply to only
the video I have"). Everything the inspector changes stays on THIS video: on its slides, `frames[id].ownLooks['kind:<kind>']` (`changeVideoLook`, once a picture, one step of Undo per
field). The slides it shares with its twins (the detailed lines play the same slides) show it too.
- **Words**: the font, weight, size, alignment and color of this video's words (`ownLooks['kind:words']`, over the shared `videoText.words`: `vtextOf` in
  `components/storyboardPlayerDom.js`).
- **While a text is retyped** (double-click it in the video): its fields instead (`TextFields`, `components/StoryboardTextEditor.jsx`).
  - Its look (font, weight, size, alignment, color) is this video's words'; it is taken off the text itself, so the text shows it.
  - Its box's X Y W H is the text's own (`vtext`). The box with its handles stays ON the video, and the words are typed in the video.
  - Reset: this text and this video's words as the videos have them. Done (or a press elsewhere) ends it.
- **Background, Plate, Gray side, Yellow outline** (`LOOK_PARTS`): the paint picker (the outline: its color and thickness). The minus in a section's header puts this video back to how
  all the videos have it (`resetVideoLook`).
- **Apply to all**: the blue button kept at the sidebar's bottom (`applyVideoToAll`).
  - This video's looks become the shared ones, on every video and slide of every board: the colors go to `looks`, the words to `videoText.words`.
  - The video then follows them, its own taken off. One step of Undo.
  - It is off while nothing was changed on the video.
- **A double-click on a color** in a video (not a text: `lookTargetAt`) picks the video with that color's section lit and brought into view.
- **Connector lines** (the user, 2026-10-21: "make the purple line editable with changing arrow head and colors"): on a video that has them (`svg.sec-flow-lines`, `svg.sec-rk-arrows`), their color, thickness and arrow head (Arrow, Triangle, Dot, None: `ARROW_HEADS`, `HEADS` in `components/storyboardDom.js`, which rewrites the svg's `<marker>`). A look kind like the others (`connector`), so This video first, then Apply to all. **Deleting a line** (the user, 2026-10-22: "a way to cancel any line I want by selecting and deleting"): double-click it in the video, then Delete (the key, or the section's button). It is gone from this video's slides (`hide` in its own connector look, the lines named by `lineName`: their `data-iq-target`, else their place `#n` in the drawing). It is never shared by Apply to all. Bring back the lines shows them again.

**The gradients, the way Figma does them** (the user, 2026-10-21: "where you see just the gradient itself with dots ... where you can just change from a color wheel"): `PaintField`
(`components/StoryboardPanel.jsx`), in the inspector and everywhere in the sidebar (a frame's Background, an asset's Fill, the device color).
- **Solid / Linear / Radial** at the top.
- The gradient itself as a **bar with a dot for each color** (`GradientBar`):
  - drag a dot along the bar to move it;
  - click the bar to add a color there, in the color the gradient has at that point;
  - drag a dot away from the bar, or press −, to take it off (two stay; eight at most);
  - the **color wheel** under it changes the picked dot (or the plain color).
- A **dial** for a linear gradient's angle (Shift: steps of 15°), then the texture and the ready ones in a compact row.
- Pure parts: `moveStop`, `insertStop`, `colorAtStop`, and `paintFromCss` (a captured plate's CSS gradient made a paint, for the inspector to start from) in `lib/storyboardPaint.mjs`.

**What is kept, and where** (`lib/storyboardEdits.mjs`):
- **The shared look** is `edits.looks[kind]`: `{fill, at}` for background, plate and panel; `{stroke, strokeWidth, at}` for outline (`LOOK_KINDS`, `setSharedLook`).
  - It is in every board's file.
  - The page copies it to the other boards 0.8 s after it last changed here, with the look of the video words (`setSharedLooks`, `setVideoTextAll`; `looksSent` in
    `components/Storyboard.jsx`). That covers the inspector, Undo and Redo, but not a drag at every move.
  - What comes from the board's own file is not sent on. Two copies merge by `at`, the newer one winning.
- **A part's own look** is in `frames[id].ownLooks`:
  - `'kind:<kind>'`: This video;
  - a layer's key: the sidebar. A part restyled in the sidebar over a shared look keeps what it was given there; so does a slide's background (`BACKGROUND`, `'@background'`).

**How it is drawn.** `applyLooks` is called at the end of `applyEdits`, so it goes over the slide's own styles; the split design's metal plates follow it too. On each part it
puts the part's own look, else its kind's own on that slide, else the shared one. The kinds are found the same way everywhere: a layer root keyed `plate` or `panel` (`-2`…), and
`.iq2-mark` anywhere. The board's slides (`FrameArt`, the ghost of a duplicate) and every video (`build` in `components/storyboardPlayerDom.js`; a slot is drawn again when
`edits.looks` changes) call it. The engine's `kindLook(kind)` says what a kind shows on the frame a video is on: the color a field starts from when no look is set.

**Note:** it is on every slide, the Scratch and Fonts lines too (the user asked for "all slides"). Zoomed far out, the board shows the captured pictures until a slide is
drawn live.

## The Animations line (the user, 2026-10-12)

"Add a line on top called animations where it's just different animation like cursor click on something, highlight, handwritten, zoom in, fade in with scale in, fadeout, etc. All animation we already did, make sure it looks amazing." The first line of Improved Quality is **Animations** (above Fonts and Scratch): one **video** for each animation the videos play, in the board's own look (the user, 2026-10-12: "make them videos not slides"), and **the reel of all of them** at the right of the last one (the first run of `VIDEO_RUNS`: about 1 min 15 s). A video on the board is a player in place of its slides: a purple **VIDEO** header with the animation's name, a poster (the picture it settles on), a big play button and a control bar; click it to play it. Its note under it says how it moves, with the numbers the player uses. Every slide of it still has a **name** ("Cursor click · first click: translated") and is a frame of the line.

Scenes, in order: fade in with scale (a title, small and faint to full size) · fade out (a title growing as it goes) · handwritten (the pen) · panel wipe (the software comes in, the dark panel wipes across, the tablet glides left) · cursor click (it arrives, hovers, presses, the screen changes; twice) · highlight (the outline after the art) · zoom in (the board pushed in on the closed missions, then out) · pop up (a mission lifted out of its board) · expand (a card opens into its details) · scroll (a list moves under a swipe) · drag (the rating knob) · glide (a card goes to the top, the others slide) · color change (a timer turns orange, then red) · claim and close (a mission goes Open, Claimed, Closed) · menu, drawer, video (the burger menu, the Knowledge Base, Onboarding, a video playing with its timeline).

**Videos, not slides** (`lib/storyboardCells.mjs`, pure and tested; the page draws a video with `<StoryboardPlayer cell>`): a line can be a **line of videos**: `lines.added[id].videos` is `[{id, name, ids}]`, each video made of the slides `ids` (frames of the line, in order). While the line is shown as videos, the board puts each video where its first slide is (its **anchor**): the header says its name and VIDEO, the note under it is the video's, a player takes the place of the picture; the other slides are not on the board (`cellsOf(...).hidden`) but are still frames of the line: the video plays them, the command line shows them, the line shown as slides has them. With the line picked by its label, the sidebar's **Show: Videos | Slides** switches (the slides come back together, each video's one after the other, and going back to videos keeps that order); the command line does the same: `node scripts/storyboard.mjs line-view animations slides`. **A video is one thing**: dragging it by its number bar reorders the videos; dragged to another line it takes its slides with it (`followersOf`, the last argument of `moveFrame`) and plays in that line's video; Delete and Ctrl+X take all its slides to the Trash, Ctrl+C copies them all (pasted as frames), Ctrl+D duplicates the video (every slide, with its changes, note and name, as a video right after it: `duplicateVideo`); a line duplicated is a line of videos too. The command line works on slides (a video's first slide is the video: `to-line` moves it with its slides).

How it is made: **the frames are duplicates of the board's own frames** (a scene of the video, so it plays exactly as it does there) with the words retyped (and the pen on them), or frames of the other board pasted as frames of assets (glide, color change, claim and close); `lib/storyboardAnimations.mjs` (pure, tested: `SCENES` is the list, `NOTE` the notes) and `scripts/storyboard-animations.mjs` (reads both boards, records the videos with the line, saves like the page does, a backup first):

```
node scripts/storyboard-animations.mjs --dry   # what it would make, nothing saved
node scripts/storyboard-animations.mjs         # the line again from the scenes in the lib
```

**Running it again makes the line anew** (its frames are removed and made again, the rest of the board is not touched), so changes made by hand to the line are lost: change the line with `scripts/storyboard.mjs` (`text`, `move`, `name`, `note`…) and run the script again only when the scenes themselves change in `lib/storyboardAnimations.mjs`. Make the numbers of a note match the player's when those change (`components/storyboardPlayerDom.js`). The video's director plays a duplicate of a slide by the rules of the scene it was captured in (`sceneOf`), so a duplicate of a click is still a click.

**The videos of a board in ONE line (the user, 2026-10-13: "take all videos and put them in one line, the videos starting from The tablet and its Knowledge Base").** Each video of a board (a run of lines, `VIDEO_RUNS` in `lib/storyboardVideos.mjs`) stands at the right of the last frame of its last line, which scatters them over twenty rows. A line you added can hold them instead: its record has a **`shelf`**, the ids of the runs whose video stands in its row, side by side in that order (`shelvedRuns`, pure and tested; `setLineShelf` in `lib/storyboardEdits.mjs`; `videoSpots` in `components/Storyboard.jsx` puts each player at `x = labelW + labelGap + place * (frame + gap)`, in the row of the line, and the line has no "Add a frame" while it holds videos). A shelved video is **no copy**: it plays the runs' own lines, so an edit to a slide shows in it, and it is no longer at the end of its lines (it is in one place only). Improved Quality has one, the line **Videos** (`line-3`, right under Animations; drag its label to put it elsewhere): The tablet and its Knowledge Base | The mission: instructions to video proof | The tablet, the mission, the ratings | What managers see | The web report (the Animations video, the reel, stays at the end of its own line, and the Increased Efficiency board has its own four, not shelved). Made with the command line:

```
node scripts/storyboard.mjs runs                       # the videos of the board: id, title, lines, the line that holds it
node scripts/storyboard.mjs line-add "Videos" --after animations
node scripts/storyboard.mjs line-shelf line-3 knowledge mission ratings managers report    # their ids or the start of their titles, in the order they stand in
node scripts/storyboard.mjs line-shelf line-3 none     # each video back at the right of its own last line
```

**The detailed videos (the user, 2026-10-14: "add another line of videos under videos where it will have the same videos but citing all details and always having that gray area to the right, the details are like 'user clicks on menu' when the cursor is going to click on the menu, then 'he will find different options, and the knowledge base is...'"; on the first try: "the wording is not what I want, it doesn't say what we had, sometimes it gets bold, it's fast, and too long, should be short, and let the user read, and have same wording as we had just additional steps").** Under the line **Videos**, each board has the line **Videos in detail** (`line-4` on Improved Quality, `line-2` on Increased Efficiency): a **twin** of each video that has steps to add, playing the same lines (so slide edits show in it), with the same cursor, clicks, lesson, scroll and highlights, and **the gray area on every slide** (a slide that had it parked, the tablet alone in the middle while the cursor clicks through the Menu, has it back: the tablet is at its left as everywhere). **The words the video had stay as they were, where they were** (the scene's own words, and each time the scene changes them: "As Teams Work Information Is Readily Available" ... "Knowledge Is Readily Accessible"; `x.ownText` is what a slide says before the gaps are filled), and the twin **adds steps**, short captions of what the user does and finds, at the beats of a scene: each time the cursor goes to something ("The user taps Menu."), each result of a click ("Different options appear, including the Knowledge Base.", "It holds many media missions."), and, in the scenes of `each`, each slide where the software changes (a number pad opens, a mission moves: `screenOf` differs from the slide before). The steps are in **`lib/storyboardDetails.mjs`** (`DETAILS[board][video] = {scenes: {scene: [steps in order, the last stays]}, each: [scenes]}`: a few words, the user in the third person; a video with no step has no twin: What it shows). **Slow enough to read**: the twin's pen is 16 letters a second (`DETAIL_PEN`) and a caption stays 1.3 s once it is written (`DETAIL_READ`, `profile.detail.read`, the `tail` of the pen in `timelineOf`); the videos run longer than their originals (the mission 89 s). The twins are made from the list: `DETAIL_RUNS` / `allRunsOf` in `lib/storyboardVideos.mjs` (id `<video>-detail`, title `<title> · in detail`, `like`), their profile is the video's own **without its pace** (no `tempo`, `natural`, `rest`, `beats`, `scenes`) and `detail: {run, scenes, each, read}`; `detailBeats` in `directorOf` puts the words on the slides (as `texts` of the chat box, and `info.caption = {run, beat, text}`). A twin stands only where it is put (a shelf: `runsOf(board, lines, true)` has them with `twin: true`, `videoSpots` skips an unshelved one). **A caption is retyped in the video itself** (double-click it, as any text): the words are kept as `edits.captions[<video>-detail][beat]` (`setCaption`, `lib/storyboardEdits.mjs`; the beat is `scene:n` for step n, `scene:o<n>` for the scene's n-th own caption), over the list; the slides and the video it follows are not touched. The look of the words is the shared look of all the words as for every video. Made with the command line: `node scripts/storyboard.mjs line-add "Videos in detail" --after line-3`, `line-shelf line-4 knowledge-detail mission-detail ratings-detail managers-detail report-detail` (`runs` lists the ids). Looking again: `scripts/storyboard-text-qa.mjs L`; `window.__sbScripts['<title>']` has each item's `text` and `id`.

**Two more lines of the detailed videos: the cursor that points (the user, 2026-10-15: "a new line of videos like the videos with details but no yellow highlight, only the cursor visible all the time pointing on things we are talking about, on the bottom right of where the highlight rectangle was"; "another line where we have the yellow highlight with the cursor at the same time when we highlight"). WRITTEN, NOT TESTED YET.** Under **Videos in detail** each board has **Videos in detail · cursor only** and **Videos in detail · highlight and cursor** (`line-5` / `line-6` on Improved Quality, `line-3` / `line-4` on Increased Efficiency): the same videos as the detailed ones (the video's own words plus the short steps, slow, the gray area on every slide), as two more variants of each (`DETAIL_VARIANTS` in `lib/storyboardVideos.mjs`: ids `<video>-detail-cursor` and `<video>-detail-both`, titles `<title> · in detail, cursor only` / `· in detail, highlight and cursor`; the profile has `pointer: {marks: false}` / `{marks: true}`; the captions are the detailed video's, `detail.run` is shared, so the words typed over one are the words of the three). `pointBeats` in `directorOf` gives every slide with software a cursor: where the demo's own cursor is (a click, a drag) it is as it was, but it does not fade after its click (`clickOut`, `handGone`, `handOut`, `endClick` are off), and a slide that only shows something has the **pointer** (`lib/storyboardPointer.mjs`: the demo's hand picture as a layer of its own, `POINTER_LAYER`, an asset named `sb-pointer:hand` that the director and the engine know like the lesson's) with its fingertip at the **bottom right corner of the slide's highlight rectangle** (`cornerOf`, `POINT`: 10 px in, 6 up; two highlights: the corner of both), put by slide coordinates (`pointerMove`) so the fitting of the art to the video moves it as it moves the demo's; a slide with no highlight keeps the cursor where the one before left it, the first slides before any highlight have it low in the picture (70 % across, 78 % down the art); words alone (a title) have none. **Cursor only:** the highlight layers of every slide are taken away. **Highlight and cursor:** they stay, and come in as the cursor gets there (`lateLead` 0: the highlight does not wait 0.25 s after the move). Made with `line-add` / `line-shelf` (ids in `runs`). The Increased Efficiency board has no cursor of its own: its pointer is this layer. To look at them: play them from their lines; `scripts/storyboard-qa.mjs cuts|marks --line "cursor"`; unit tests `lib/storyboardVideos.test.mjs`.

**A fourth variant: the cursor and a pop-up (the user, 2026-10-19: "add a different line for the videos where we will be highlighting using cursor but with a small popup of the area we are highlighting and slight dimming of other things").** `DETAIL_VARIANTS` has `{suffix: '-popup', title: ', cursor and pop-up', pointer: {marks: true, popup: true}}` (ids `<video>-detail-popup`, the detailed video's captions). The cursor points as in **highlight and cursor**; the yellow outline is the border of a **card** (since the CEO's review of 2026-10-16: "do cursor, do highlight and pop") that holds a copy of the software under it (each art piece cloned at the very place and size it is seen, cut to the outline's box, its names taken off: `unnamed`), so the card is the same picture, lifted. Being inside the outline, the card fades and glides exactly when the outline does; by the clock (`spotsAt`, each picture) it grows to `POP.grow` (1.05, less where it would leave the picture or run into the words) and rises `POP.lift` (4 px) as it comes in. A **shade** (`.sb-spot-shade`, z-index 9: over the software, the plate and the gray side, under the outlines, the words and the cursor) dims the rest by `POP.dim` (30 %) times the most a card is in. A card that leaves at a move is copied over the new slide and fades there (`ghostOf`, quickly, as the screen starts to move), so it never drops behind the new software (the outlines of the other lines still do: the jump at 29.5 s of Precision Planning's "How a mission is scheduled"). Built at the end of a layout (`popMarks`); styles at "the video cursor and pop-up" in `components/Storyboard.css`. **The cursor in it** (the user, 2026-10-19): always over the cards (`.sb-popping .dh-hand`, z-index 13); it glides from one thing to the next and never fades between two (the fade out / in it first had was taken off the same day: "don't fade out the cursor between two things, it should just move to the next place, pop, then so on"); a cursor that comes in fades in where it is (no glide from the words). **On the boards** (the user, 2026-10-19: "it should be on all storyboards videos"): every board has the line "Videos in detail · cursor and pop-up" right under "· highlight and cursor", holding the same videos (`<chunk>-detail-popup`): Improved Quality `line-7`, Live Oversight `line-6`, the others `line-5`. A new board gets it with `line-add "Videos in detail · cursor and pop-up" --after <its highlight and cursor line>` and `line-shelf <line> <chunk>-detail-popup …`.

**Words written by the pen are as heavy as the page's own (the user, 2026-10-14: "sometimes for some reason it gets bold").** The pen shows its letters from a canvas, the page sets the same font and weight with about a quarter more ink (measured on Montserrat semibold, white on dark: 116,619 against 146,054), so the words jumped to bold the moment the pen lifted. The letters the pen shows are outlined by `FAT` (3 % of their size) in `components/storyboardHandwriting.js`: 148,691 against 146,054 now. Applies to every video's words.

**The pen writes during the move (the user, 2026-10-14, found with the detailed ratings video: the caption of the rating's 3 s drag appeared whole at the end of the move).** The pen touches as soon as the old words are gone (`penStart`: half the move + 0.05 s), which is part way through a move; the engine only wrote in held frames (a move showed its words as "before"), so a pen that was due to touch at 0.3 s of a 0.5 s move came in with 0.2 s of letters already written, and a 3 s move brought in the whole caption at once. `writeDuringMove` (`components/storyboardPlayerDom.js`) writes during the move too.

**Increased Efficiency follows the Improved Quality videos (the user, 2026-10-13: "update the increase efficiency, slides + videos, put videos on a line and fix the slides to follow improve quality videos that we made"; asked which parts: "same beat per scene", then "same look too pls").** (1) **Its four videos are in one line**, **Videos**, at the top of the board (`line-1`; `line-shelf line-1 board tablet results assign --video increased-efficiency-v2`, see above). (2) **The same beat in every scene that has a highlight** (`PROFILES['increased-efficiency-v2']`, the same `beats` as the Improved Quality mission's, `BEAT` in `lib/storyboardVideos.mjs`): once the move into the scene is over the highlight comes in (0.35 s), THEN the words are written, together 3 s (the pen's speed fits each caption), then 0.7 s held; schedule, points, urgency, priority | shared tablet, personal code | execution, performers, reminder | individuals, teams, initiative. Each scene is its move (0.5 s) + 3.7 s; the first slide of a video, whose art is still coming in (0.8 s), counts that as its move (4.5 s). The beat is put on the slide that WRITES the scene's words and has its highlight (`beatsOf`: the first slide of the scene whose words are new and that has an outline), not on the scene's last slide: the other slides of a scene (the second outline of Reward points, the end of a chapter, the board's own activity in "Teams take initiative") keep the time they had. Claim and close are actions, with no highlight: as they were. (3) **A yellow outline around one line of text has the text in its middle** (`centerMarks: true` in each of its four profiles, as the web report's). (4) **The look checks of Improved Quality were run on the four videos** (`node scripts/storyboard-qa.mjs cuts|marks --video increased-efficiency-v2`): no jumps; one real defect, **the outline round a whole tablet was cut by the picture's left edge** (the tablet sits against it: "On the shared tablet", "Who does what"; 36 and 134 samples with an outline covered or off the picture), so a profile can say **`marksInside: 14`** (`keepMarksIn` in `components/storyboardPlayerDom.js`, put on the four Efficiency profiles; Improved Quality's approved videos are not touched): each side of an outline that comes closer than 14 stage px to the picture's edge is brought in (the outline is smaller on that side, nothing else moves; a layout again starts from the outline as it was, `data-sb-trim`). After it: 0 and 1 samples. What is left in `marks` (a few single samples exactly at the start of a move: an old outline under the new screen for one picture) is the same in Improved Quality (8 samples), the way the check measures a move's first picture. (5) The slides themselves are the same design as Improved Quality's (the split design, the chat boxes 300 wide, centered vertically, no tails), which the board already had; nothing on them was changed.

**The words in every video are Montserrat, 35 px (the user, 2026-10-14: "on the videos fix the font to be monsterrat 35 size").** They were the slides' handwriting face (Caveat, 35 on the slides) made 45 px by the video. Now `WORDS` in `components/storyboardPlayerDom.js` is `{size: 35, font: 'montserrat'}` and `setWordsFont` (called first in `layoutSlot`) puts the font and the size on **every chat box of words of a slide in a video**, whether the words are spread over the words' side or not (`--sb-font` / `--sb-font-size`, the same variables the sidebar sets): the slides on the board keep their own face, the pen writes along the Montserrat letters, and the lines wrap to the same one width (380) as before (a slide's own line breaks are re-flowed there: "Alerts Can Be / Included To Warn / About Risks"). Titles (the opening and closing words, `role title`) are not captions and are as they were. Applies to both boards and to the Animations line's videos too (its "Handwritten" demo now writes in Montserrat as well). **Cost:** captions of three Montserrat lines make a taller canvas for the pen than two lines of handwriting, and the pen redraws it every picture; in a real-time play of "The tablet and its Knowledge Base" the picture cost went from 11.7 ms (the old face) to 13.1 ms (p95 17.0 to 19.0), so the pen in a video draws at 2 canvas px per stage px (`PEN_K`; the board's own play button keeps 3: `prepareWriting(stage, bubble, maxK)`), which is crisp at the video's size and brought it to 12.2 ms (p95 17.2; pictures over 33 ms 6, it was 12).

The user designed one frame (the line **Scratch**, frame 3, id `knowledge/bubble#3`) and asked for the whole
storyboard to follow it ("same background, same text instead of a chat box, two half backgrounds with the
tablet on its half ... redo everything except the scratch line on top, don't change anything there"). What the
model is, and so what every frame has now:

- **Two halves**: the frame's own background is a dark metal gradient (the right half); over its left part
  (to x ≈ 1031) a **plate** (a rectangle named *Plate*, -238.7, -29.5, 1269.9 × 958.9, gradient #656a73 → #9ea4b0,
  stacked at the back) holds the frame's art.
- **The art** (the tablet, the mission, the report, the cards: what the frame's main layers paint) fits the model's tablet
  slot (the tablet's body, x 44.6, y 45.5, 1128 × 809, middle at y 450); art narrower than the slot is centered on the
  plate (x 515.6), wider art sits as the tablet does. One scale for a whole line (the biggest that lets every frame of the
  line fit, 0.3 to 1.35), each frame centered; a **partial** frame (art under 55% of the line's biggest: a card still
  alone) keeps the place of the next full frame, so what stays on screen does not jump. Hands, ripples, outlines and
  other layers over the art move and scale with it.
- **The words** are no chat box: the model's look (Caveat, 34.99 px, white, fill `transparent`, outline width 0, no tail,
  width as it was, 300), the middle of the words at (1370.3, 450). A frame of only words (a title) has the same
  background, **no plate**, its words white and in the font they always had (Poppins bold 700, the demos' own title font, at the demo's size: 62 px; the user, 2026-10-08: "make the conclusion and title font the font we had before instead of handwriting"; the title and closing-words frames of both boards, and the four `c1-title` frames of the first line: knowledge 1, 2, 16, 17).
- **The iPad** is the model's: a flat black frame, its screen scaled 1.03 (a thinner frame), the column names
  (*Open - 3 ...*) 10% bigger, a drop shadow on every mission chip.
- The line named **Scratch** is never touched (`--skip`, default *Scratch, Fonts, Animations*).

`node scripts/storyboard-split.mjs` does it (the site must be running: it measures every frame in a headless browser;
`lib/storyboardSplit.mjs` is the pure part, with tests; `scripts/storyboard-split.page.js` runs in the page). It reads the
model frame for the background, plate, words, bezel and screen scale, measures where the art and the words are, and
saves like the page does (the board's revision, a backup first: `backups/`, reason *manual*). Running it again leaves
frames already made as they are, so it is also how a **new or recaptured frame** gets the design:

```
node scripts/storyboard-split.mjs                              # both boards, every line but Scratch
node scripts/storyboard-split.mjs --video improved-quality-v2 --lines alerts,links
node scripts/storyboard-split.mjs --dry                        # what it would do, nothing saved
```

Done on 2026-10-07: 127 frames on Improved Quality and 68 on Increased Efficiency (the backups are the
`--manual` ones of that day). It needed one fix in `applyEdits` (`components/storyboardDom.js`, `stack`): a layer that
sits inside a demo's camera wrapper, or is a plain block (not positioned) with a transform on it, ignored its
place in the stacking, so a plate sent behind it still covered it; both now follow the stacking order.

## The other sections: a board each (the user, 2026-10-14: "work on all the other sections ... exactly like the Improved Quality videos")

The narration is `website Narration (October 14, 2026).docx` (project root; ~25 sections in four groups: Operations, Training, Risk, Knowledge). **One group at a time, Operations first** (the user's answer);
each section is finished and looked at before the next. A section is **data** and gets **a board of its own** (`/storyboard?video=<id>-v2`) with the same four lines of videos the Improved Quality board has:
**Videos** (one video per chunk of the narration), **Videos in detail** (the same videos, steps added), **· cursor only**, **· highlight and cursor**.

- **The spec**, `lib/sections/<id>.mjs` (the model is `live-oversight.mjs`; the format is described at its top): `chapters` (the words of the narration as written, `/` ends a line; `art` the state the stage is in; `end`
  a state the art goes to while the words are said; `marks` the yellow outlines, `{col}` a column of the table or `{target}` a `data-iq-target`; `acts` what the cursor presses and the state it gives; `title: true` a
  words-only chapter), `chunks` (the videos: the chapters each plays), `details` (the steps of the detailed twins, short, "The manager clicks Reports."). Register it in `lib/sections/index.mjs`.
  The registry feeds the storyboard's board menu and CLI (`SECTION_BOARDS`), the cursor's stops (`SECTION_STOPS`, `components/storyboardPlayerDom.js`), the click targets (`SECTION_TARGETS`, `lib/demoTargets.mjs`),
  the runs (`SECTION_RUNS`, `lib/storyboardVideos.mjs`: `VIDEO_RUNS`, the detailed twins `DETAIL_RUNS`, a profile per chunk with `centerMarks` and `marksInside`) and the steps (`SECTION_DETAILS`, `lib/storyboardDetails.mjs`).
- **The art** is a stage component, `components/sections/<Name>Stage.jsx`, drawn from a state object, registered in `STAGES` of `components/sections/SectionStage.jsx` and shown by the dev-only route
  `/section-stage` (`window.__stage.show(stage, state)`). Live Oversight's reuses the product's own pieces (`OverviewScene`, `DataReport`, `UsageReport`) with data in `lib/liveOversightData.mjs`.
  **The Team Board's column header is always seen** (the user, 2026-10-19: "that header that should always be visible ... it can be filtered but always having a header for each column"): in `OverviewScene` it is
  its own table (`.iq-ow-head`) above the rows (`.iq-ow-rows`), because the capture films a scroll as a move of the scrolled element's first child, and a sticky header inside the rows' table left with
  them. Its look is the product's (the user's screenshot): `#1271b7`, the tree's lines, pills as wide as their time, the boosted row with its flag, Canceled, Triggered at ↓, Position past the edge. Anything the cursor
  presses or an outline goes around carries `data-iq-target="<name>"` (a table column: `th[data-iq-col]`). The report's window is the class `iq2-report` (with the page `iq2-report-page` inside it, panned by
  `translateX`): the video treats it as a **web device** (`REPORT`: as wide as the tablet's frame is seen), the same as the Improved Quality report.
- **The capture**: `node scripts/capture-sections.mjs [--site] [--section <id>] [--only ch,ch]` (the site running) opens the stage in a headless Chrome and makes every frame of every chapter (start, outline, empty box,
  words, hand, click, result), writes `public/storyboard/<board>.json` and, for frames the board has no edits for, the **split design's** bubble edits (`styles.bubble`, no tail, 300 wide). It warns "target is not in view"
  when an outline's or a click's target is outside the window (pan the chapter's `art` to it). **Every box is measured in stage px** (divided by the page's own scale: the page used to film the stage at 1700 wide, and
  the outlines and the cursor came out 6% off the software, even past the window's edge); a recapture keeps the edits. **The loop is `lib/sections/captureCore.mjs`** (`captureSection`, `extract`,
  `defaultLooks`), shared with the AI demo call, which draws the same frames in the visitor's page with the visitor's data (docs/mission-animation.md, "Storyboard videos"); `--out <file>` writes one section's
  board elsewhere and leaves the edits alone (to compare a capture with the one on disk). **Precision Planning and Requesting Maintenance draw from data** (`lib/sections/liveData.mjs`, a `data` prop whose
  default is the board's own: a capture without data is byte-identical to the board on disk; check it with `--out` after changing a stage).
- **The board's lines**: after the first capture, `node scripts/storyboard.mjs line-add "Videos" --first --video <board>` and `line-shelf <line> <video ids…>`, the same for the three more (ids `<chunk>`, `<chunk>-detail`,
  **Since 2026-10-20 one command does it:** `node scripts/storyboard.mjs section-lines --video <board>` makes the five lines (Videos, Videos in detail and its three variants) at the
  top, each holding its videos side by side; run again, it finds them by their titles and puts their videos back.
  `<chunk>-detail-cursor`, `<chunk>-detail-both`; `DETAIL_VARIANTS`). Check each video on its board before the next section (`qa-pen.mjs`-style frames, `scripts/storyboard-qa.mjs cuts|marks|play --video <board> --line "<part>"`).
- **The cursor that points** (cursor only / highlight and cursor): at the bottom right of the highlight, **never lower than `POINT.room` (92 px) above the picture's bottom** (a column of a table runs to the bottom of the
  window; the hand would be cut by the edge), and it **comes in with the software** (`intro`: faded in with the first slide, not before it). `lib/storyboardPointer.mjs`.
- **The spec's words for what happens in a chapter** (read by `scripts/capture-sections.mjs`, in the order the frames come): `art` the state it starts in; `marks` first (a chapter with no acts), or `marksFirst` (the
  outlines, then the cursor works), or `marksAfter` (on the state it ends in), or `marksLate` (the words first, then the outlines one after the other: the way to have two or more outlines in a scene, each
  is on screen for its own 1.5 s); `point: [targets]` (what the cursor of the pointing videos goes to when the slide has no outline: the first one in view; an invisible `Pointer hint` layer, `x.hint` in
  `pointBeats`); `before` states the art goes to before the cursor works (a quiz that pops); `acts` `{target, name, state, then: [{name, state}]}`
  (the cursor presses `target`, the art goes to `state`, and on to each `then` by itself: a mission that opens and then expands); `end` a state, or `[{name, state, marks: false}]` one after the other (`marks: false`:
  the outlines go when it comes); `view` what the frame's scene is called (`data-view`); `title: true` words only. A chunk (a video) may have `showStep` (the mission's list keeps the step under the cursor in
  view: `{scene, gap}`) and `pace` (`{scene: {extra: seconds}}`: the scene stays longer). Scenes that only show something (no outline, no cursor, no states) get the same beat as an outline's (3 s + 0.7 s held:
  `beats.plain`, `beatsOf`). A title's lines are short (a title wider than the picture is cut: break it with `/`).
- **The pieces** (`components/sections/parts.jsx`; each a `data-sec-part`, named as the video knows it): `TabletPart` (the board; `compact` for five cards in a column; names `card-<id>`, `card-<id>-exec|who|pill|title`,
  `menu`, `add`, `menu-<item>`), `DemandPanel` (the On-Demand list: `demand-<title>`, or `demand-<id>` for an item `[kind, title, id]`), `MissionPanel` (the mission by itself: checkpoints `yes-<id>`, `no-<id>`, `cp-<id>`, `field-<id>`, `add-photo|video-<id>`,
  a training with its text, player or quiz; `expand` 0 to 1 pops it as a card then opens it; `scrollTo` a name), `FlowPart` (cards on their own with the purple connectors: `<id>`, `<id>-exec|who|pill|ratings`),
  `Qr` (the look of a QR code, not a real one). The web report is the `iq2-report` window. **Keep the DOM the same in every state** and fold what is closed (`.iq2-reveal`, `gridTemplateRows: 0fr`): a state that
  changes the structure is crossfaded through a blank, one that only changes styles is morphed (rows fold open, lists scroll).
- **What is seen is centered, and only what is INSIDE a window moves** (the user, 2026-10-15: "always center what we are seeing, it's a phone then center to that view, if it's a dashboard then scroll right or
  left to center always what we highlight ... never show empty space or move tablet, tablet stay where it is, also use the tablet we used in improve quality"):
  - a **phone view** (`MissionPanel`, the three phones, the phone that scans, the QR cards) is centered on the plate, x 521 (the plate is 0 to 1042; `left` 341 for the mission at 1.5). A card that pops for it
    (the ticket of Exception Management) pops over its empty lower part; the phone does not move aside.
  - a **dashboard** (the `iq2-report` window) never moves: its page slides sideways and its list scrolls inside it, so that what is outlined (or pressed) is in the middle, **never past an edge** (the pan
    is held between 0 and the page's width less the window's, the scroll between 0 and its end; a thing wider or taller than the window starts at its edge). The spec says nothing: the capture puts
    `state.focus` (the data-iq-target names, or `col:<name>` for a table column) on the first outline, on what the cursor presses, and on each outline in turn (`focusOf`); a stage with a window calls
    `useCenter(ref, {focus, pan, scroller, scrollTo})` (`components/sections/parts.jsx`). A state with a `pan` of its own (a drawer that has to be seen) takes the centering off. The video moves from one
    centering to the next as a scroll.
  - **cards on their own** (`FlowPart`: a mission, its arrow, the ticket, the next mission) are one group, centered on the plate (x 521, y 450) by measuring (`sec-flow-inner`, `center`), again in every state: a
    card that pops in makes the group wider and the first card glides over to keep it centered (the user, 2026-10-16: "the missions etc. it should be centered"). A card that pops over a phone view
    (Exception Management's ticket) is not centered (`center={false}`): the phone is.
  - check: `centerqa.mjs`-style probing: at each slide's hold, the union of the cards / phones / dashboard boxes against x 521 (the tablet is 89 px right of it by design; the dashboard is at its fixed fit).
  - a **tablet** stays where it is (`tabletFit`), and is the Improved Quality one: a flat black frame, thinner (its screen 1.03), the column titles 15.67 px (`TABLET` in the capture, put on every frame).
  - a layer with nothing in it is not drawn (`FlowPart` returns null), and a flow layer is not named `Isolated missions` (the video lifts that one out of a board): an empty layer was glided into the card
    that came, from the size of the whole layer, as a huge card shrinking. A card's id is never the same as a target of the mission beside it (the video glides things with the same `data-iq-target`).
- **The alert ticket** (the user, 2026-10-16: "create this UI for ticket ... ticket board is just like team board but with a red title saying what department it is instead of the black title ... make sure all
  tickets are like this, all alert tickets"): `components/TicketCard.jsx` (+ `TicketCard.css`, imported by `Storyboard.jsx` too: the captured sections are plain HTML there): the title and the timer pill, a
  red-orange "A" badge with "N Response(s) Triggered This Ticket", a dashed rule, the response that raised it, a building icon with the location, a dashed rule, the date right-aligned (who answered it at the
  left, once claimed, with the execution timer before the pill). **The red-pink border with the soft glow is only for a ticket on its own, popping out of what raised it (`alert`: the cards of `FlowPart`); on a
  ticket board the card is plain, like the team board's (the user, 2026-10-16: "the red outline only shows up when the ticket is not in the ticket board, like on the normal background").** Used by the interactive board (any mission of `type: 'Ticket'`), the cards on
  their own (`FlowPart`, `kind: 'Ticket'`, with `response`, `location`) and the simulator's boards (`SimDevice` `TicketChip`). A **ticket board** is the team board with the department in red
  (`demoState.ticketBoard`, `TabletPart ticketBoard`, `.mi-department--ticket`: "Maintenance", "Operations"); its cards are tall (232 px at scale 1: two to a column), so `card()` centers a ticket on the same
  line as a mission card. In the sections: Maintenance's ticket, claimed and closed boards are the Maintenance ticket board (the other tickets on it are samples); the escalation alerts, Item Expired and
  the exception alerts are tickets with their own response lines.
- **Precision Planning is the product's Overview, Personal Board, Timeline** (the user, 2026-10-19: "change the planning board in storyboard to look exactly like the UI I sent"): `PlanningStage.jsx`
  draws the web app's own screen in the 1110 px window, nothing panned: the top bar (Overview outlined), the boards (Personal Board) and views (Timeline outlined), the toolbar (Bulk Action, Filter,
  Group by, Expand/Collapse, Export, Idle; 12 AM - 12 AM, 1D, the date), and the table Name / Positions / the 24 hours: a level-1 row (a location) on `#f0f9ff` with blank hours, a level-2 row (a
  team: its count and the green clipboard, the missions of each hour in orange, a small 0 where none) on `#f0f9ff` when open and white when closed, a mission row (number, name, ⋮, a position tag,
  a dark count or a gray small 0); the blue toggles (filled with a down chevron when open, outlined with a right one when closed) and the tree's gray lines. The rows are Units, then Teams, then
  Missions (the narration's), so the toolbar says Group by: Unit. The cursor's "number 1" is the count in the first hour the mission occurs (`badge-<id>`). Styles: `.sec-pl-*` in `sections.css`.
- **The quiz is the Improved Quality one** (the user, 2026-10-16: "make the quiz always the same as the one in improve quality"): a section's training with a quiz plays the same lesson screen the mission video
  has (`lib/storyboardLesson.mjs`: the notice (or the video) on top, the arrows bar with "Quiz", "1. Please select ALL of the correct statements.", the statements with their square boxes, the blue
  Submit & Close), the cursor ticking the first two statements and pressing Submit & Close, then back to the mission with the training Done. A chunk says `lesson: {scene, topic}`; a `topic`
  (`LESSON_TOPICS`: its title, a written notice, its three statements, where the mission sits on that board's stage) makes the screen a written lesson (no clip to play); no topic is the shelving video.
  The stage's own quiz (`.iq2-m-quiz` under the training tile) is no longer played in a video. Used by Dynamic Auditing ("A Quiz Can Be Required…", topic `exits`).
- **The cursor presses the right thing** (the user, 2026-10-16: "make sure that the cursor clicks on the right thing, sometimes it clicks in a weird position"): the cursor's fingertip goes to the middle of
  the element its stop names (`clickSel`, `placeHand`, `centerHand`), so (1) the name is on the thing itself: a card on its own (`FlowPart`) has its `data-iq-target` on its `.chip`, not on the 1080 px wide
  board it is drawn on (the click landed 400 px to the right of the card, on the dark side); (2) the old rule "the plus is never what the videos click, the burger menu is" is for the Improved Quality videos only:
  a stop that names `add` goes to the plus (the On-Demand list of Maintenance and Support went to the menu). Check with `clickqa.mjs`-style probing: seek each stop's end of move and compare the fingertip
  with the box of the target (`scripts/` scratch; the click moment itself is a slide later, with the screen already changed).
- **Titles are white on the dark** (the user, 2026-10-15: "the title and conclusion are black, they should always be white"): the capture puts the dark panel over the whole picture on a title frame and gives its
  `title` layer the Improved Quality look (Poppins, white, 700; 36 since the CEO's review of 2026-10-16, was 62: every board's title slides were set to 36 on 2026-10-19) when the frame has no edits yet; a title line is at most 37 letters (`sections.test.mjs`).
- **Outlines** (the user, 2026-10-15: "the highlight sometimes doesn't look really good"): a thing is outlined with room round it that grows as the thing gets small (`PAD` 8, 11, 15 px: the thick border never
  touches a pill or a name); `pad` / `padX` / `padY` on a mark set it; rows that sit one under the other get **`marksSequence`** (one outline at a time, going from one to the next, not stacked over each other)
  and a small `pad`; `node scripts/capture-sections.mjs --section <id> --shots <dir>` saves a picture of each outline over its art, to look at them (`scripts/` scratch `shotsheets.mjs` makes sheets).
- **Increased Efficiency** (the user, 2026-10-15: "go over increased efficiency, it's not good"): remade as a section like the others (`increased-efficiency-v3`, `lib/sections/increased-efficiency.mjs`,
  `components/sections/EfficiencyStage.jsx`: the three personal boards, the team board with schedules, points and timer colors, the faces, the personal code panel by the mission, claim and close, the
  execution times and names, the initiative), with the Oct 14 narration, its four lines of videos and the pointing cursor. The old board stays in the menu as "Increased Efficiency (previous)".
- **Done** (2026-10-15): Live Oversight, Dynamic Auditing, Requesting Maintenance, Requesting Support, Tracking Expirations, Replenishing Inventory, Exception Management, Reporting & AI, Precision Planning (with
- **Training, Risk, Knowledge (the user, 2026-10-20: "do not forget about the other videos in training/risk/knowledge"; not Streamlining Complexity):** 15 more boards, each
  registered in `lib/sections/index.mjs` with its own spec, stage (`components/sections/<Name>Stage.jsx`) and CSS (`components/sections/<id>.css`, loaded everywhere the art is drawn
  through `components/sections/sectionStyles.js`). A spec with `draft: true` is being built: the board menu leaves it out. A section's own quiz lessons are in its spec's `lessonTopics`
  (`SECTION_LESSONS`, read by `lib/storyboardLesson.mjs`). `scripts/capture-sections.mjs` takes a Chrome port of its own (`--port`, else random): several sections can be captured at once.
- **The board menu is grouped** (the user, 2026-10-20: "add the name of each section in the dropdown like Risk then indent and show subtitles"): `BOARD_GROUPS` in
  `lib/sections/index.mjs` (Operations, Training, Risk, Knowledge, in the narration's order), drawn as `<optgroup>`s by `menuOf` in `components/Storyboard.jsx`; the Trash after them.
- **The real product is the reference** (the user, 2026-10-20, admin.taskmaverick.com, the organization TM Training only, looking only): **"search by mission / person / ..." is a
  column's ⋮ menu, on every board and report**: View Options ▸ (Pin, Highlight, Autosize, Expand / Collapse All, Reset), then the column's filter (Name: Sort by + Search By Keyword;
  a person's column: People and Positions to pick from, the People list a search, the names with their boxes, Close), Hide Column, Apply (blue once there is something), Close.
  `OverviewScene` draws it (`ColumnMenu`, `frame.menu`, `frame.filter`; Live Oversight's state `colMenu`, `filter`). **History is the real one**: no Bulk Action, one date-range box
  at the right, its own columns (Name, Reference, Closed By, Opened At ↓, Open, Claimed, Duration, Closed At, Type, Position - Closed by), every run a row of its own, newest first,
  group rows with "-" in every column. Live Oversight's last video: Performance History (Overview, then History), By Mission (the Name column's menu: the keyword, Apply), By Person
  (the toolbar's Group by: Person since 2026-10-21, see "The CEO's review of 2026-10-20"; it was the Closed By column's menu), then By Checkpoint, Gallery View and the area's evolution in the report as before (the user: "Report's Gallery View";
  History has no checkpoint column).
  Improved Quality and Increased Efficiency, which were done before: the whole Operations group). Each has its four lines of videos. **Next, after the user has looked: Training, then Risk, then Knowledge.**
- **Photographs instead of drawings** (the user, 2026-10-27: "instead of vectors, generate images like the ones I sent, use openai api key. where you give our UI and improve the image"): what a
  stage DRAWS that is not the product (a room, a crowd, a map, a document) becomes a photograph made by `node scripts/generate-images.mjs [--only <job>] [--n 3] [--dry]` (`npm run gen:images`): an
  OpenAI image EDIT (`gpt-image-2.5-sunburst`, high) whose inputs are a layout guide (the drawing as it was, rebuilt in the script), our own UI (a captured piece of `public/storyboard/ui/`) and the
  user's style reference (`scripts/image-refs/`: the kitchen with the Team Board on the wall, the Operational Manual); the prompt and the inputs of each picture are a job in `JOBS`. The picture is
  made at the art's own proportions (what the model frames is what the board shows) with a mask that holds the device where the guide has it. A job with `place` keeps the live device on top (the
  real UI, sharp and animated): the device the model drew is measured (its black frame) and the stage's constant is written so that the live one covers it, so **the board is captured again after
  it** (`node scripts/capture-sections.mjs --section <id>`, the site running). `--n 3` makes variants (each prints the place it would give), `--use <picture.png>` takes one of them without a new
  API call, `--dry` only writes the inputs; the key is `OPENAI_API_KEY` (environment, else `~/.claude/api-keys.env`), never printed. Done: **Meal & Rest Breaks's room** (`break-room`,
  `public/storyboard-art/break-room.jpg`, the `.sec-br-scene::before` in `meal-rest-breaks.css`, so the boards captured with the drawing show it too, their drawn pieces hidden; the wall tablet is
  smaller, WALL 0.33 → 0.22: "the tablet looks too big, should be smaller", the user, 2026-10-27).
  **Then every board (the user, 2026-10-27: "update things like operational manual to the image I sent without the background + any other UI that is not the software like the A Consultant May
  Generate Revenue From Mass Adoption to be a generated image, please do not generate multiple images for one thing, just a good one, on all the storyboard"): ONE call per picture, no
  variants.** Run with no job, the script only lists them (`--all` makes every picture again). What carries exact words or data stays live over its picture (the break room's tablet, the BI
  report on the monitor's screen, the certificate's name and dates); a transparent picture (`transparent`: the model leaves the background out) is trimmed to what is in it.
  - Standardizing Enterprise: the Operations Manual is the user's picture (the book, its light, six plaques), `operational-manual`: no API call, its backdrop taken out by `cutout` (the solid
    things kept whole, the light kept as a warm glow for the dark plate); `KnowledgeFlow` places it 590 × 394 at the left, the line starts at the plaques, the cards are at x 712.
  - Innovating Consulting: the crowd (`crowd`, one picture that fades in as the drawn people did) and the coin (`coin`, every coin); the BI report is on a monitor (`bi-monitor`: its screen is
    chroma green, found and blacked out by the script, which prints where it is; the report is laid out at the screen's proportions at its own height and scaled into it).
  - Content Adaptation: the two states keep their exact outlines, filled with land (`land`) under their color (white until the mission lands).
  - Automated Certification and Learning Efficiency: the certificate's paper (`certificate`: its border and its seal) under its live words (CSS only: boards captured before it show it too).
  - Risk & Liability: the HR training's cover (`hr-training`) instead of the drawn title card.
  - Requesting Support: the sign and the package are photographs with their QR codes and words printed on them (`qr-sign`, `package`; CSS only, boards captured before them show them too).
  A picture whose HTML changed (the manual, the crowd, the monitor, the states, the HR cover, the break room's tablet) is on a board only once that board is captured again.

## The CEO's review of 2026-10-16: point and leave, big boards, the heartbeat

Notes, quotes and transcript: `docs/meetings/2026-10-16-ceo-review.md`. All of it is in the video player (`components/storyboardPlayerDom.js`); the slides on the board are as they were, except
Precision Planning's page (1600 wide now) and the sections' outlines (they carry what they are round). **It overrides the 2026-10-01 rule "the hand is for buttons only".** "The CEO's videos" below
are every video without a cursor of its own (`profile.pointer`: the "cursor only", "highlight and cursor" and "cursor and pop-up" lines keep their own cursor).

- **The cursor goes from thing to thing, it never fades between two (the user, 2026-10-19, after this review: "don't fade out the cursor between two things, it should just move to the next
  place, pop, then so on, change all of them"; this wins over "point, then leave" and "click and go" below):** `keepHand` (after `pointMarks`): between two slides where the cursor works (it points,
  it presses) in one run of a video (no title between), it stays where it was while the next words are written (`rest`), then glides to the next thing, which pops; a slide that was to fade it
  (`handGone`, `clickOut`, the lesson's play) keeps it instead. It comes in at the first thing of a run (out of the words, or in place on a big board) and fades after the last one. The fade-out /
  fade-in between two places (the hop) is gone from every line, the pointer lines too.
- **But it leaves when the screen changes (the user, 2026-10-20, every video, every line: "the cursor should fade out and come from the left of the words if the scene UI changed,
  it should never stay put at something when screen changes even when something like a picture appears, only stay if it's same UI and continuous movement like the step by step yes yes
  no add video"):** `leaveOnNewScreen` (after `keepHand` / `pointBeats`, so in all the lines) compares the screen of every slide where the cursor would go on with the next one's
  (`uiOf`: `uiSkeleton` of each art layer, its tags and classes three levels down with states and texts left out, plus the overlays named wherever they are: the Knowledge Base, the
  photo / video viewer `iq-mv`, the side panel `iq-od`, a video player `iq2-m-player`, the lesson, the gallery's rows; a menu or dropdown is left out: what the cursor opens itself is
  the same screen). Another screen: the cursor stays where it was (where it pressed) and fades as the screen changes (`handGone`; a slide of its own, `~away`, when the next one had
  it going on), then comes in again from the LEFT of the words, at their middle (`enter`). Same screen (Yes, Yes, No, Add video, ticking a quiz, Menu then its item): it glides on.
  Checked: a card that opens its mission, the photo viewer, the side panel, a new page, the Knowledge Base, the video viewer leave; step by step, a menu, the next photo in the viewer
  glide. `storyboard-qa.mjs cuts` finds no jump it did not find before.
- **And it is only there to point or to click (the user, 2026-10-20, about Improved Quality, "prioritize this before anything": "the cursor not showing until I want to highlight or
  click on something, pop shouldn't be on top of cursor and cursor shouldn't be there if there is no continuous movement, clicks or highlight"):** `keepHand` keeps the cursor between two
  things only when they are `calm`: the same scene, the same screen (`uiOf`), no title and no film between (step by step, the outlines of one scene, a menu then its item). Between two
  scenes (the next words are written meanwhile) it fades after what it did and comes in again for the next thing. The lesson's play: it presses and goes while the clip plays, in every
  line (`lessonBeats(…, true)`). The pointer lines (`pointBeats`): a slide with nothing to point at (no outline, no hint, no click) has no cursor, and one left waiting is kept only when
  it is `calmAround` the things before and after it. A press that gives a slide with no cursor keeps it there to fade (`handGone`), and a slide that was only to fade it after a
  `~away` loses it (it does not come in again to fade). A cursor that fades out during a move is drawn over the NEW slide (a ghost copy in `B.stage`), never under its cards and pops;
  in every video the cursor is z 13 (`.sb-stage.sb-in-video .dh-hand`), over the shade, the outlines, the popped cards and the words. Check: the director's trace
  (`window.__sbScripts[title]`) has no `rest` cursor across scenes.
- **The words first, then the highlight and the click; a panel's cards one by one (the user, 2026-10-21, Improved Quality: "do not highlight or pop until the text finishes writing then
  highlight, clicks ... while missions showing up ... first mission then 2nd then 3rd ... one by one while everything is dimmed a bit and then text then highlight onboarding"):** a profile's
  `wordsFirst` (IQ `knowledge`): new words are never pushed on to the slide after a click; the slide that brings them is played twice, the words first (no cursor, no highlight), even when the
  cursor goes on from a click, and the detailed twins' own steps too (`~say`); the words then stay while what the click opened goes on (a video playing). `stagger` (IQ `knowledge`: the
  Knowledge Base): on the first slide where the panel is, its cards (`.iq-kb-card`) come in one by one over the dimmed board once the move is over (`staggerAt`, by the clock), and the pen
  waits for the last one (`penAt`). A cursor leaving (`~away`) never brings the next slide's highlight with it. The cursor's layer root is put over everything in a video (z 1000, important),
  not only `.dh-hand`: a demo's cursor comes in a wrapper the board stacks with the others.
- **Three cuts the section builders found, fixed in the player for every board (2026-10-21):** a click that swaps the whole screen for another (the states for the California
  mission): the cursor fades with the old screen (gone by 45 % of the move, not 60 %), so it is never left alone on an empty picture; a cursor that leaves on such a swap goes the same way
  (`swap-out`). A popped card of the pop-up line that leaves fades over half the move (`swap-out`, was `quick-out`), and the shade with it: in a quarter it went in a picture or two.
  A panel that opens all the way drops its clip (`clip-path: none`, `MissionPanel` in `components/sections/parts.jsx`): a morph cannot go to `none`, so it switched half way (the "pop
  then open" snapped); the morph now goes to the same clip opened all the way (`inset(0 … round r)`), whatever the board's captures say.
- **Point, then leave** (`pointMarks`, in `directorOf`; the leaving is now only after the last thing of a run, see above): a slide that brings in a yellow outline is played as the words (the slide without its new outlines), then for each new outline the hand on it
  (`POINTER_LAYER`, its fingertip at the outline's bottom right corner, a little inside, so the hand hangs out of it and covers none of its text: the user, 2026-10-19; kept above the words' band on a big board: `placePoint`) with the outline coming out of its fingertip as a growing circle (`revealMark`, a clip-path; the
  outline is whole, not faint, so the page never shows twice), then the hand fading where it is (`handGone`); the outlines stay. Two new outlines: the hand points at one, then the other (it fades
  out and in between: the hop). Timing `POINT` (0.6 s there, 0.45 s circle, 0.45 s on it, 0.5 s leaving, 1.2 s after). An outline is new when it is not the same one (same scene, same place within
  6 px) in the slide before: the captures call every outline `circle`. Not a slide where the cursor clicks (its outline is the click's). The beats of `profile.beats` (highlight first, then the words)
  are off in these videos: the words come first.
- **The yellow circle with a small pop** (`popMarks`, `spotsAt`): every outline is a card that holds a copy of the software under it, its yellow border and glow on the card, lifted 5 % (less near an
  edge or the words) and 4 px up as it comes in. Only the "cursor and pop-up" line dims the rest. A card that goes is copied over the next slide and fades there (`ghostOf`), so it never drops behind
  the new software. **A card never hides what it is round (2026-10-27):** a piece of the art is copied when its own box OR what paints in it (`paintedBox`) is under the outline: Increased
  Efficiency's "Mission cards" layer is a 1600 x 0 box its cards hang out of, so tested by its own box it was never copied and every card of Unique schedules, Reward points, Timers change color
  and Automatic priority was an empty white box over the very card, pill or points it was about. A list scrolled by the clock (`driveScroll`) is scrolled in the cards' copies too.
  `storyboard-qa.mjs marks` reports a card that shows no text or picture where the art under it does ("its card hides what it is round").
- **Click and go** (now only after the last press of a run, see above): `keepCursor` is off; a press after which the screen goes on by itself (a lesson plays, a quiz comes) makes the hand leave (`clickOut`) and come again for the next press; a
  section's act with `leave: true` too (Reporting & AI: the photo, then the × that closes it, then the video). A run of presses with nothing to look at in between (step by step, Yes, Yes, Yes)
  still glides. On a section board only the presses its spec names are presses (`known`): the page
  re-centered for the next target is not one.
- **Big boards: words at the bottom** (`boardLayout`): a slide whose software is the web window (`.iq2-report`: the overview, the reports, the planning, a dashboard) and that has the words' side shows
  the window's WHOLE page (the pan taken off, the window as wide as its page; what is drawn over it moves with it), across the picture (`BOARD`: edge to edge since 2026-10-21, see "The CEO's review of 2026-10-20" below; it was 24 px margins and 16 px from the top), the gray side as a band under it (132 px) with the words in its middle, centered, up to 1320 px wide. Outlines that know what they are round (`data-sb-target`,
  `data-sb-pad-x/-y`: `scripts/capture-sections.mjs` writes them) are put round it again (`remeasureMarks`), the others move with the page. On such a slide the hand appears where it goes (it fades
  in) instead of gliding out of the words (`slot.bottom`). Everything it changes is undone at the next layout (`undoBoard`).
- **The heartbeat** (`timerPlan`, `tickTimers`; the sections' boards only, `TICKING`): their slides are captured at states, so their timers are the same in every slide; in the video a running timer
  counts up one second a second from the first slide it runs in, across the slides (known by its mission and kind: the overview's row and column, a card's title and kind, the phone's mission by its
  title: the card and the phone are one clock), and stops at what it reached when the mission is closed. Which run is the board's rule (CLAUDE.md, the timer rules). A popped card ticks too.
- **Sizes:** the words in the videos are 26 (`WORDS.size`; the video text editor's shared look also says 26 since 2026-10-17), the titles 36 (`TITLE_SIZE`, `setTitleFont`).

## The CEO's review of 2026-10-20 and the user's answers (2026-10-21)

Notes and transcript: `docs/meetings/2026-10-20-ceo-review.md`.

- **The missions are outlined as rows, with their column's title.** On the overview, open, claimed and closed each have two outlines:
  - the rows of the missions in that state, from the mission's number to that state's column;
  - the column's title on top.

  A mark `{rows: '<state>', to: '<column>'}` is measured by `rowsRect` (`lib/sections/rows.mjs`, from each row's `data-ov-state`) in the page's
  centering and the video's big board, and the same way in the capture's `extract`. `{head: '<column>'}` is a column's title. Their names are
  `rows:<state>:<column>` and `head:<column>`.

  "Who performed each mission" and "The execution duration" stay columns. "Who Is Performing" was taken out (the same as who performed).

  A chapter's `focus` says what the page looks at when its outlines do not fit in the window together: Closed At's rows are 1400 px wide. The video
  shows the whole page anyway.
- **Big boards edge to edge.** `BOARD` is margin 0, top 0, gap 0. The window is as wide as the picture and as tall as everything over the 132 px
  band: cut if its page is taller, white under the page if it is shorter. It is square, with no shadow and no border, so the light gray plate is
  never seen. The full board of Live Oversight (`layout: 'under'`) is drawn the same way by its stage: 1600 × 768, the words at `UNDER` in the band.
- **A failed audit triggers missions (Reactive Training).** No Close. A Fail draws a purple line to a lesson's card. The audit then scrolls just far
  enough to show the next checkpoint (`scrollTo: '<name>@bottom'` in the shared `Panel`), and that Fail draws a line to another lesson.

  The audit is centered until the first lesson, then moves aside (scale 1.3). Each card is level with its checkpoint, and a checkpoint scrolled
  under the summary keeps its line from the window's top (`AuditView`, measured in whole px).
- **By Person is a Group by** (the CEO: "group by, I would say ... you can do it by person with group by"; the user, 2026-10-21). In Live Oversight's History video, the cursor presses the
  toolbar's "Group by: Unit" (`board-group-by`) and then Person (`board-group-Person`). The runs of the mission searched for are listed under the person who closed each one, with no second
  level (`historyByPerson`). The menu is the Usage report's own (`GroupMenu`, exported, its options named by `target`), with Unit, Mission, Team (the real Team Board's) and Person (the CEO's; the real product has it on the Personal Board). Its targets are not the
  report's `group-*`, so the video never glides one into the other. The stage's state: `boardGroup`, `boardGroupMenu`. By Mission stays the Name column's filter (the CEO's "uh-huh").

## Exporting the videos as MP4 files (the user, 2026-10-28: "add a way to export the videos in /storyboard")

**On the All videos page too, the Remotion films included (the user, 2026-11-11: "add a way to export videos from the storyboard videos"; written, NOT tested).** Every video of `/storyboard?video=all-videos` has an **Export MP4** button in its head, beside its status (`ExportAllButton` in components/StoryboardExport.jsx; development only, like every export). When the board plays a Remotion cut, the film itself is rendered: `POST /api/storyboard/export {video, cut: true}` reads the board's saved edits, takes the command of the cut its variation plays (`renderCommandOf`, lib/remotion/cuts.mjs: `cd "D:\Documents\Saas\videos" && npx remotion render <composition> <file>`) and runs it there (`startCut`); the button shows Remotion's "Rendered n/total" as a percent, and the file of that project's `out/` is downloaded when it is done. The film's right-click menu has **Export as MP4** as well, over "Copy the render command". When the board plays its slides, the button exports every part of its video, one MP4 each, one after the other (`exportMany`; each is the export described below). One export at a time on the site; a click on the button while it works stops it. A Remotion render needs that project's `node_modules` (`npm install` there once).

**What it makes.** A silent MP4 (H.264, yuv420p, BT.709, `+faststart`) of a video exactly as the board plays it: 1920 x 1080 at 30 pictures a second by default (the video is drawn 1600 x 900, `SCREEN` in `lib/storyboardExport.mjs`, and
is taken at the file's size through the browser's device scale, never stretched). Every shelf video, every Animations cell and the main board's player are videos; a video of a minute takes a few minutes (about 15 pictures a second).

**How (deterministic, not a recording).** `scripts/storyboard-export.mjs` opens the board in a headless Chrome (the same way `scripts/storyboard-qa.mjs` does: a fresh profile, the software renderer, the page's writes to `/api/storyboard` blocked, so nothing
on the board is saved), makes the window 1600 x 900 (device scale = file width / 1600), moves the `.sb-world` so the video's `.sb-pl-screen` is at the window's corner and hides everything round it (the sidebar, the other videos, the controls: the siblings of
the screen's ancestors get `visibility:hidden`; the screen and its `.sb-pl-layers`, the editor's shapes, texts and pictures, stay). Then for each picture n it calls `window.__sbSeek[title](n / fps)` (dev only, the same as dragging the video's bar), waits for
two animation frames and for what is on the picture to load (an image, the lesson's clip being put on its second; at most 1.5 s each, only what is seen), takes `Page.captureScreenshot` (JPEG q95, or `--format png`) and writes it to ffmpeg's stdin
(`image2pipe`). The video's length is `window.__sbTotal[title]()` (the exact timeline total, set next to `__sbSeek` in `StoryboardPlayer`; the clock on the bar is rounded). Because every picture is a seek, the file does not stutter whatever the machine
does, and the same video gives the same file.

**Where the buttons are** (development only: the file needs the dev server, Chrome and ffmpeg): the video editor's top bar (**Export**, then the percent while it is made; a click while it is made stops it) and the sidebar with a video picked
(**Export** section UNDER **Apply to all**, the user, 2026-10-28; also under the Apply to all of an element picked in the video editor: size 1280 - 3840, pictures a second 24 / 30 / 60, **Export as MP4**). Both are `components/StoryboardExport.jsx`: they `POST /api/storyboard/export` `{video, title, width?, fps?}`, which spawns the script with `--json --exact` and
tracks it in memory (one export at a time; `GET ?id=` is its progress, `GET ?id=&download=1` the file as an attachment, `DELETE ?id=` stops it and kills Chrome and ffmpeg with it). What an export is doing is kept in the module, not in a button, so picking
something else does not lose it, and the browser downloads the file when it is done. The files are also kept in `exports/storyboard/<board>/<title as a file name>.mp4` (not in git).

**From the command line** (for several, or all, videos):

```
npm run export:storyboard -- --video improved-quality-v2 --list
npm run export:storyboard -- --video improved-quality-v2 --line "The tablet and its Knowledge Base"
npm run export:storyboard -- --video improved-quality-v2,increased-efficiency-v2 --width 1600 --fps 24
```

`--line` is a whole title or words in titles (`--exact`: a whole title only); without it, EVERY video of the board (an hour, for a board of forty). `--crf` (0 - 51, 18 is as good as the eye can tell), `--format png` (no loss before H.264, slower), `--out`,
`--site`. ffmpeg is looked for in `FFMPEG_PATH`, the PATH, Shotcut and the copy the Python package `imageio-ffmpeg` has (the first that has an H.264 encoder: libx264, libopenh264 or Windows' h264_mf); else `winget install Gyan.FFmpeg`. `CHROME_PATH` for a Chrome
or Edge in another place. The pure parts (options, size, which pictures, file names, the encoder, ffmpeg's arguments) are `lib/storyboardExport.mjs` with `lib/storyboardExport.test.mjs`.

**Not exported:** sound (the videos are silent), the lesson video's own track (the clip plays muted in them), the board's slides (frames; those are the board).

## The page (what the user has)

- **Sidebar** (right, like Figma's design panel, no hints): an asset → Position (align in its
  frame, or to the others picked with it; X, Y; rotation), Layout (W, H; a UI element and a
  picture keep their proportions), Appearance (opacity, corner radius), Fill, Stroke, Effects (drop
  shadow, layer blur, background blur: the + lists them; a chat box takes a layer blur, which blurs
  its words and its shape), Text (font, weight, size, line height, letter spacing, alignment,
  **color**), Asset (Put back, Apply to all in this row, Delete). W and H each have a **lock**. Position has
  **copy / paste position** (also Ctrl+Shift+C / Ctrl+Shift+V and the right-click menu): pasted on
  the picked assets, or, with frames picked, on the same asset in each of them. A frame → its line, Duplicate, Add frame after, Reset, Delete. A line →
  its name, Add frame, Add line below, Duplicate, Delete. Nothing → the board: Add line, Export,
  Import, Back up now, Backups. Number fields: Enter, arrows (Shift = 10), drag the label to scrub.
- **Scaling several at once** (the user, 2026-11-09: "multiselection should give me ability to scale up everything at once"; written, NOT tested): with several
  assets picked, one box is drawn round the ones in the frame pressed ("N picked · w × h"), each keeps its own outline, and the box's **corner handles scale
  them all** by one factor from the opposite corner, like Figma: their places spread out or close in, a UI element grows by its scale, a box (picture,
  drawing, rectangle, outline) by its size, a text box and a chat box WITH their words (font size; the line height, letter spacing, corners and outline they
  were given). Picked in several frames, each frame's ones scale from the same corner of their own box. The background (fixed) stays; a locked width or
  height keeps that one's size, it still moves. One step of Undo. `startGroupScale`, `groupRectOf` and the `group-scale` drag in components/Storyboard.jsx.
- **Picking** (the user, 2026-10-06): Shift+click adds an asset to the picked ones **in any frame**
  (they move, nudge, copy, cut, delete, align and take the sidebar's changes together); **a click again
  at the same place** (not a double-click) goes to the layer under, one by one, then round again;
  **a rectangle drawn on a frame's background** picks the assets it touches (Shift adds, in any frame;
  drawn from a full-frame backdrop that is not selected it also draws one, a click still selects it);
  **frames picked together are carried together** by their number bar (`moveFrame` takes several ids);
  **double-click on text** retypes it and the scale handles stay on, to change its size. Pure parts:
  `lib/storyboardPick.mjs`; the page's measuring: `layersAt`, `assetsIn` in `components/storyboardDom.js`.
- **Rectangle tool** (R, the toolbar; the user, 2026-10-07: "a rectangle tool where I can put it with any gradient"): drag on a frame (Shift: a square; a click: a 360 x 220 box there). The sidebar of the tool sets the Fill first (the same control as Background: Solid / Linear / Radial, colors, textures, all the metal presets) and the corner radius; afterwards it is an ordinary asset (handles stretch it freely, Fill / Stroke / Shadow / blur in the sidebar). `lib/storyboardShapes.mjs`; the box is `<div data-sb-box="rect">`, the fill is `styles[key].fill`.
- **Scale tool** (K, the toolbar; the user, 2026-10-07: "if I press K I should be able to scale it up with font not just boundaries"): like Figma's. K (or the toolbar button) turns it on, K / V / Esc turn it off. Picking, moving and retyping work as with Move; only a handle drag differs: a box or a chat box **scales with what is in it**, always keeping its proportions (Shift does nothing), the corner or side dragged under the pointer, the opposite side staying put. A chat box's **words scale with it** (`styles.size`, and `lineHeight` / `letterSpacing` / `strokeWidth` when the sidebar gave it one) while its box gets the matching size (`sizes`): the area inside its padding scales by one factor, so the words wrap exactly as they did; the padding, corners and outline its style gives it stay as they are. A box (a rectangle, picture, spotlight) is scaled by its handles keeping its proportions, and the corner radius and outline width it was given scale too. A UI element already scaled by its handles (CSS `scale`, fonts included) is the same as with Move. A locked width or height leaves it alone (no handles). One drag is one undo step. Without K a chat box's handles still resize only its box (its words keep their size). Pure maths in `lib/storyboardScale.mjs` (`contentFactor`, `scaledBox`, `scaledStyles`; tests beside it); the drag is `type: 'scale'` with `content` in `components/Storyboard.jsx`. From the command line the same result is `style <frame> <chat box> size=<px>` plus `size <frame> <chat box> <w> <h>`.
- **Stacking** (the user, 2026-10-07): **Ctrl+]** brings the picked assets forward one place, **Ctrl+[** sends them back one; with **Shift** to the front / the back (in every frame they are picked in). Stored per frame as `order` (the keys, the one at the back first; `layersOf` sorts by it, `applyEdits` gives each top-level asset its z-index by its place, a chat box's words just above its shape); things added later go on top. Reset clears it. `reorderKeys` / `moveLayers` in `lib/storyboardEdits.mjs`.
- **Device color** (the user, 2026-10-07: "make all iPads' frame #535353 instead of black"): an asset with an iPad in it has a **Device color** section; style key `bezel` (a color). The iPad's frame is a photo (`public/tablet-frame.png`), so it is tinted by lightening it: `.tbl-tablet[data-sb-bezel]::after` in `Storyboard.css` (the color, masked by the photo's own shape, `mix-blend-mode: lighten`): black becomes the color, highlights stay. Device color is a **paint** (the sidebar has the same color / gradient / metal presets as Background): a plain color lifts the photo's black; a gradient (**Chrome mirror**, gold…) replaces it (`[data-sb-bezel="paint"]`, normal blend). A thinner frame = scale the iPad's screen up (`scale <frame> <asset>/<path to .tbl-screen> 1.07`: the cutout is 1099×766 in a 92 / 64 px frame, so 1.07 thins it ~40% evenly); done for `knowledge:5` on 2026-10-07 with Chrome mirror. The UI is always above the frame (`.tbl-screen` z-index 1 in `Storyboard.css`: a bigger screen covers the frame), and a gradient frame gets a **rim light** (a bright top-left edge, a dark bottom-right one, a soft glow on top: drop-shadows of the frame's own shape) so it reads as 3D. A gradient frame has its own outline (an SVG mask in `Storyboard.css`: the photo's body x 47-1235, y 22-874 of 1285 x 896 and the screen cutout 92, 64, 1099 x 766) with outer corners of **36 px** where the photo's are about 55 (the user, 2026-10-07: "a bit less round, to follow the norms"); change the radius there (the `A36 36` arcs). **iPad glass** (the first preset; the user sent a photo of a real iPad's top edge, 2026-10-07): near-black glass with soft diagonal streaks of light, and a paint option **Polished metal edge** (`edge: true`, `addRim` in `storyboardDom.js`): a thin bright silver line with a streak of light, and a dark hairline inside it, drawn round the frame's outline as an SVG added last inside the `.tbl-tablet`. CLI: `node scripts/storyboard.mjs device <frame|all> <color|preset id|none>` (every asset whose HTML has an iPad, one save; `--video` for the other board). Done on 2026-10-07 for every iPad of both boards (35 + 28) with `#535353`.
- **Professional faces** (the user, 2026-10-07: "different fonts, much better but professional"): **Playfair Display** and **Fraunces** (serifs), **DM Sans**, **Sora**, **Space Grotesk** and **Manrope** (sans) are in the Font menu too (ids `playfair fraunces dmsans sora spacegrotesk manrope`; `next/font` with `preload: false` in `app/layout.jsx`, so no other page fetches them). To add one: `layout.jsx`, `FONTS` (lib/storyboardEdits.mjs), `FONT_STACK` / `FONT_NAMES` / the match in `lookOf` (components/storyboardDom.js).
- **Fonts** (Text > Font): Inter, Montserrat, Poppins and two **handwritten** ones, **Caveat** and **Kalam** (the user, 2026-10-07: "a handwritten font for the chat"; registered in `app/layout.jsx` with `next/font`, listed in `FONTS` in `lib/storyboardEdits.mjs`, stacks in `FONT_STACK`). A chat box takes it like any text; its shape is drawn again once the font has loaded (`whenFontsLoaded`).
- **Background and gradients** (the user, 2026-10-06: "change background color, with gradient … a metal plate like color as one of the presets"): with a frame picked the sidebar has **Background** (all picked frames at once): Solid, Linear or Radial gradient (colors with positions, angle, + Add color, a **Texture** menu: brushed metal, fine grain, cross-hatch, perforated, diamond plate) and the ready ones: **metals first** (Metal plate, brushed steel, aluminium, chrome, titanium, dark metal, gunmetal, diamond plate, perforated steel, carbon, gold, brass, copper, rose gold: each a gradient with a texture over it, `TEXTURES` in `lib/storyboardPaint.mjs`), then a few color gradients. **No plain-color presets** (the user, 2026-10-07; Solid is still a type to pick any color). Stored as `edits.frames[id].background` (a color string or `{kind, angle, stops:[{color, at}], brushed}`, `lib/storyboardPaint.mjs`); an asset's **Fill** takes the same (a chat box: plain colors only). `applyEdits` puts it on the stage, so the board, Alt+drag ghosts and the video all show it; in the video it is a layer of its own that cross-fades while the assets glide.
- **The video** (the user, 2026-10-06: "on the right side of the first line … a video where it changes
  position of its element if you change them in the storyboard, same for content … smooth, clean"): past the
  last frame of the first line the board has a player. **Since 2026-10-08 (the user: "animate the first part,
  The tablet and its Knowledge Base, and put it on its right") it is that part's video**: it sits at the right of the demo's
  first captured line (whichever lines of your own are above it: Fonts, Scratch) and plays only that line's
  frames; on Increased Efficiency that is its first line, The title. Before, it played **all the frames in board order** (lines
  one after the other), each drawn like the board draws it (the demo's HTML, then `applyEdits`), so any move,
  scale, retyped words, asset brought in or taken out, and Undo, show in it. Timing: a frame stays as long as the
  demo did before the next (`time`), between 0.6 and 2.6 s (1.2 s when it has no time); the move into it is
  at most 0.5 s, eased. Between two frames drawn alike, an asset in both **glides** from where it was to where
  it is (the old and the new look cross on the way), one only in the first fades out, one only in the second
  fades in; another scene just dissolves. Play / pause (the button, or a click on the picture), a bar to go
  anywhere (a mark where each line starts), the clock, the line and number of the frame it is on. While it
  plays that frame's number bar is green; picking a frame on the board (not while playing) puts the video on
  it. **Handwriting plays in it** (the user, 2026-10-08: "add the hand write animation to the video"): a frame whose chat box has a
  pen (`anims`) stays long enough for it (`timelineOf(frames, writeSecondsOf(edits))`: the move in, 0.15 s, the seconds, 0.8 s), its words are
  not there while the frame moves in, are written stroke by stroke by the video's clock (the bar can be dragged through the writing;
  `prepareWriting` in `components/storyboardHandwriting.js`, made ready while the frame before is held, so it does not stop the
  picture), and are plain words again after; a frame picked on the board shows them written. On the Knowledge Base line the pen is on
  `knowledge/words` (knowledge:5) and `knowledge/hand-3#2` (knowledge:11), where its two chat boxes first appear. **Text is editable inside the
  video**: a double-click on a text in the picture stops it on that frame (all there: moved in, written) and retypes it there, exactly like
  on the board (Ctrl+Enter or a click away keeps it, Esc drops it); the words are changed on the board too (that slide, and the other slides
  of the video that show the very same chat box: `retype` in `Storyboard.jsx`, one place for the board and the video; nothing else is linked), Undo undoes it. **The text's look, place and
  boundaries are editable in the video too (the video's text editor, below).** **Changes between two frames** (since 2026-10-08): an asset in both frames that looks the same only
  moves (the frame's chat-box mode, empty or words, is part of the look of its chat box only: it used to make the tablet and the plate
  cross each other and wash out); a picture that is in only one of the two is crossed with the other without a dip (the new one comes
  in over the first half, the old one leaves in the second); **words changed in the same place** (a title, a chat box) are swapped one
  after the other: the old ones leave in the first half of the move, the new ones come in the second, never both at once. Code: `components/StoryboardPlayer.jsx` (controls, clock), `components/storyboardPlayerDom.js` (two stages,
  Web Animations, paused and set by time), `lib/storyboardPlayer.mjs` (timeline, pairing, fades; tests in
  `lib/storyboardPlayer.test.mjs`). It is not on the Trash board.
- **Lines**: click a line's green label to pick it (Delete, Ctrl+D, Ctrl+C / V, Shift+2, Enter =
  rename), double-click to rename it there, right-click for its menu; `+ Add line` under the last
  line; an empty line has an "Add a frame" placeholder. **Drag a line's label up or down to move
  the whole line** (its frames go with it, the other lines slide to make room, Esc cancels;
  `lib/storyboardEdits.mjs` `moveLine`, kept as `lines.order` in the saved file).
- **What you see never depends on where you are** (the user, 2026-10-06, after a screenshot of a blank,
  half-drawn board when zooming out): a frame that was changed is drawn live as soon as it comes near
  the view, at any zoom, and then stays drawn (`drawnOnce` in `Storyboard.jsx`); only unchanged frames
  (their picture IS the capture) switch between picture and live. While the board moves it is one layer (`will-change: transform`) that keeps
  the picture it had when it started: zoomed far out from there it would have to cover the whole board
  at the old sharpness (gigabytes of graphics memory: the browser goes white), so after each factor 2 of
  zoom the layer is drawn again at the new zoom (`rasterZoom` in `Storyboard.jsx`). Frames coming
  into view are drawn a few per animation frame, nearest the middle first (`liveQueue`), so a fast
  zoom never freezes the board; the frame you are on is drawn at once. **While the board moves, nothing
  is drawn** (`liveQueue.hold`): the frames wait until it settles (130 ms), their pictures showing until then.
- **Speed (the user, 2026-10-22: "make the storyboard tool mooore clean and faster")**, measured in
  headless Chrome on Improved Quality (long tasks, frame times, CPU profiles): **an edit** (8 nudges of
  an asset) blocked the page 4.7 s (625 ms a nudge) → about 0.05 s; **the page at load** had 140 live
  frames and 29 700 elements → 16 and 4 900. What it was, so it is not brought back:
  - **Every edited frame was drawn at load**, on screen or not (with the split design: all of them),
    and worked on again at every edit. Now only those near the view (`drawnOnce`, above).
  - **Reading after writing.** `drawShape` measured a chat box after the one before had been drawn,
    and the stacking (`stackAll`) read a layer's style after the one before had been written: the page
    laid itself out again each time. Now all is read, then all is written (`drawShapes` for several
    stages at once).
  - **Each edit rebuilt every video's script** (`directorOf`). `StoryboardPlayer` now keeps it until one
    of ITS slides, their edits or the shared looks change (`made` ref); the slow string parsers
    (`capturedWords`, `uiSkeleton`, `offsetIn`) keep what they found (`keep` in `storyboardPlayerDom.js`).
  - **`document.fonts.ready` read after every frame drawn** (each read worked the styles out again), and
    each frame's chat boxes drawn again after it. Now one listener for the board (`fontRedraws`):
    when a font has come in, the drawn frames' boxes are drawn again once, in the next animation frame.
  - **What this browser keeps (the user, 2026-10-22: "cache everything so it can make it super fast for me, it can use my local
    storage")**: a board opens with the edits as this browser last had them, read from **IndexedDB** (`components/storyboardCache.js`,
    the store `boards`: `{rev, edits, pending}`; it was localStorage, 5 MB in all, too small for every board) while its frames are
    still being fetched (`openLocal`), and the file is only asked whether it changed since (`/api/storyboard?rev=`: a few bytes when
    it did not, else its edits, which are taken at once, merged with what was not saved yet: the file always wins over an older copy,
    and an older copy is never saved over it). `pending` is true from the moment a change is kept until the file has it: a copy
    with changes the file never got is saved again when the board opens. Without IndexedDB (a private window) the page reads the
    file as before. The board's frames (`/storyboard/<board>.json`) are fetched while the page's code loads (`preload` in
    `app/storyboard/page.jsx`). **A video's script is made when the video comes near the screen** (`armed`), not for all 41 videos
    when the page opens; until then its header and bar show the length and the line marks it had the last time
    (`storyboard:clock:<board>:<title>` in localStorage). **The frame a playing video is on** is marked on the frame
    (`data-sb-playing`), not in the board's state: the whole board was drawn again at every frame of a video. On Improved Quality
    (headless Chrome, dev server): a reload is settled in about 0.47 s (0.7 before), the first play stalls once 0.11 s (0.3).
    Not kept, because it would not help: the frames' finished HTML (what costs is the browser laying them out and painting them,
    which it does as much from kept HTML) and the pen's paths (made in a few ms since the pen was made faster).
  - What is left: zooming far out over a whole section board paints about a hundred full screens
    (200 to 300 ms of the browser's own painting, the same as before); the first play of a video makes
    its first slide (about 0.1 s). The measuring script is not in the repository (it ran from a scratch folder).
- **Zoom**: a wheel notch (Ctrl / ⌘) is 15% at most and glides, fractional notches too (Windows
  scaling sends 133.33…); notches add up; a pinch follows the fingers, never more than ~16% an
  event; Ctrl + / Ctrl − walk presets about a fifth apart (`lib/storyboardView.mjs`).
- **Snapping**: a dragged asset lines up with the frame's middle and edges and with the other
  assets' edges and middles, red guides showing where (Ctrl / ⌘ held: freely; `lib/storyboardSnap.mjs`).

## A video's speed (the user, 2026-10-29: "add a way to change speed from editor")

After "make the words show up faster" (Increased Efficiency: the pen at 42 letters a second, a scene's highlight + words in 1.8 s), the speed is a thing to change from the editor. A video picked
(on the board, or in the video editor) has a **Speed** section in the sidebar, under its Words:

- **Words** - the pen's letters a second (`cps`, 4 to 90). The titles and the scenes without a beat (claim, close...) are written at it.
- **Scene** - the seconds a highlighted scene takes, the highlight and the words together (`beats.seconds`, 0.6 to 8; the scene then stays its `hold` more). Only videos that have scenes with a beat show it.
  In those scenes the pen goes at the speed that has the words written by then, so this is their words' speed.
- The minus next to **Speed** goes back to the video's usual (its profile in `lib/storyboardVideos.mjs`).

It is the VIDEO's own (`edits.speed[<video title>]` = `{cps, seconds, at}`, `setVideoSpeed` / `videoSpeedOf` in `lib/storyboardEdits.mjs`, put over the profile by `withSpeed` in `StoryboardPlayer`), it is kept
in the board's file, merged between copies (the newer wins) and is in Export / Import. The "Videos in detail" twins have their own slow pen (a caption has to be read); their Words slider changes it.
Not built / tested when written.

## All text at 30 letters a second (the user, 2026-10-29: "make all text speed 30 letters per second")

Written, **not tested**. `ANIM_CPS.default` (`lib/storyboardEdits.mjs`) is 30 (it was 22), and that is the pen of **every** video:
- **No profile has its own `cps` any more** (the 42 of Managers, the old Increased Efficiency, the sections' `FAST`, Live Oversight's full board are gone) and the detailed twins' `DETAIL_PEN` is the same 30 (it was 16; a caption still stays 1.3 s once it is written).
- **A video's pen never takes the speed a slide's chat box was given** (`anim` in `components/storyboardPlayerDom.js`): the video's `cps` (the Speed section, `edits.speed`) else 30.
- **A scene with a beat** (highlight, then the words) **takes what the words need**: `beatsOf(kept, spec, cps)` makes the words' time `letters / cps` and the scene `fade + gap + that`, so the pen really goes at 30. The seconds a
  profile says (`beats.seconds`: 3 in Improved Quality's mission, 1.8 in the sections) are then only the usual of the **Scene** slider: once that slider is moved (`withSpeed` puts `beats.fixed`), those seconds are kept and the pen goes at the
  speed that fits, as it did before. A scene's hold after the words (`beats.hold`) is unchanged.
- The stored note under the Animations line's "Handwritten" video still says 22 letters a second (the line's text is made by `lib/storyboardAnimations.mjs`, now 30; the stored one changes when the line is made anew).
- Tests changed to match: `lib/storyboardEdits.test.mjs` (the default), `lib/storyboardVideos.test.mjs` (the twin's pen).

## All videos: one stitched video per board (the user, 2026-10-29)

Written; looked at in the browser (2026-10-29). `/storyboard?video=all-videos` ("All videos", the group "Videos" at the top of the board menu). **It is a board like the others** (the user: "the all video board should be like the
other boards, with figma style paning etc"): the same canvas (the wheel pans, Ctrl + wheel and a pinch zoom, Space + drag, the middle button or the Hand tool pan, the background pans too, Shift 1 / Shift 0, Ctrl + / −, the zoom % menu,
the view kept for a reload: `storyboard:view:all-videos`), a green label for each group (Operations, Training, Risk, Knowledge) at the left, **the size of a line's (1010 x 112), level with the bars**, and **all the group's videos in ONE line** at its right (no next line: the
user, "exactly like the other boards"), each placed as a video of a board is (`.sb-pl`: the purple bar with the pill, its name and length, 188 px under it the picture 1600 x 900, then the board's bar of controls). **No title inside the video's
picture**: far away it is an empty picture with the play button, and a panel at the right with the videos by group and their status (click one: the canvas goes to it). `lib/storyboardAllVideos.mjs` (the data and the
layout, `layoutAll`), `components/StoryboardAllVideos.jsx` + `.css` (`.sb-av-*`), `node scripts/storyboard.mjs all-videos` (read-only list).
- **References: anything put on the canvas stays where it was put** (the user, 2026-10-30: "if I put a video in /storyboard in any of the boards it should put it where I put it, even in a blank space, videos/images and anything, it's like a reference for me"; written, NOT tested yet). On every board and on this page: a file dropped or pasted (at the pointer) is an item on the canvas itself, in no frame and in no video, so no video plays it: `edits.refs` {at, items} (`lib/storyboardRefs.mjs`, `components/StoryboardRefs.jsx`; this page's are in `content/storyboard/all-videos.json`), the file in `public/storyboard/references/` (`/api/storyboard/reference`, streamed, up to 4 GB, not in git). A picture, a video or a sound with its own bar, anything else a card with its name (double-click: opens it). A drag moves it (Shift: one axis), a corner resizes it, a click plays it, Delete deletes it (the board's Undo brings it back; All videos has no Undo), right-click: Open in a new tab, Delete; Zoom to fit and a reload count them. A picture dropped ON the picture of a frame still goes in that frame, at that point (it is an asset of the slide); on a video, on a frame's notes or on a blank space it is a reference.
- **A reload keeps each video on its second** (the user, 2026-10-30; written, NOT tested yet): a video that was played or moved saves its part and that part's second when the page goes or it leaves the screen (`storyboard:all-videos:place:<board>`, `placeKeyOf`) and comes back held there, paused.
- **Which:** Improved Quality and every section board that is not `draft` (the previous Increased Efficiency is not in it), in the board menu's order (26 now).
- **Each video is the board's line "Videos"** (the videos on the left of that line, from `edits.lines`' shelf; NOT "Videos in detail" and its variants) played from the first video to the last as one video: one play button, one
  bar, one clock. **No numbers, no ticks, no "where am I"** (the user: "remove the numbering and those lines in the timeline, telling me where I am doesn't matter to me"). A board with no such line plays its runs in
  `lib/storyboardVideos.mjs`' order (Improved Quality without the Animations).
- **It plays the board's own slides and edits** (each part is an unchanged `StoryboardPlayer` in `cell` mode for the real run), so a slide, a pen speed (`edits.speed`) or a layer fixed on the board shows in the stitched video, as in the detailed twins.
- **A video is made ready only when it is on screen and the zoom is 28% or more** (`LIVE_ZOOM`; 26 at once would be too much): far away it is its bar and an empty picture.
- **Status on top of each video:** a pill in its bar, "In progress" (amber) or "Final" (green). `FINAL_BOARDS` in `lib/storyboardAllVideos.mjs` lists the final ones (empty: all are in progress, Increased Efficiency too; add `'increased-efficiency-v3'` when its fixing is done).
- **A double-click on a video** retypes a text in the part that is on, the **right-click menu** opens that part in its own board's video editor, in a new tab (it writes `storyboard:editor:<board>` and the board reopens on it): "A video's right-click menu", below.
- **One video is selected at a time** (the user, 2026-10-30, the first step of working on the comments here: "first I should be able to select the video, when I play it, it should select it and show me selection in the title purple rectangle by a blue stroke, I can select video from title or from playing the video itself"; written, NOT tested yet): the selected video's purple title has a blue stroke (`.sb-av-cell.is-selected .sb-pl-head`, 12 world px of `--sb-blue`). A press on the video selects it: its title, its picture or its controls, so playing it selects it, and it does not stop another video that is playing. Picking a comment on it does too (`select` in `onPin`; a pin keeps its press to itself). Esc or a click on the empty canvas (not a drag of it) let it go, with any comment picked; selecting another video puts down a comment picked on the one before. The Hand tool, Space and the middle button pan over a video without selecting it. A reload keeps it (`SELECTED_KEY`).
- **The inspector of a selected video is all its comments** (the user, 2026-10-30: "selecting a video will show in inspector in the right all comments in the video"; written, NOT tested yet): the sidebar's list of all the videos gives way to the video's name, how many comments it has and how many are done, and one row per comment. A stitched video keeps its comments on its parts (`edits.comments[<the part's title>]`), the list joins them (`stitchedComments`): in the order the video plays them, numbered through the whole video. **The pins on this page say the same number** (`number` of `StoryboardPins`), so in the board's video editor, which numbers a part's pins by the order they were placed, a pin can say another number. A row: the pin's number (green when done), the words, the second of the whole video (`timing`, told by the video once it is ready; empty until then). A click on a row stops the video on that comment, brings the video on screen if it was not, and picks it: **its fields stay under the list** (`CommentPanel`; its At is the whole video's second: `offset`), so the next comment is one click away. A pin picked on the picture lights its row. A video with no comments says how to put one. **The selected video is always made ready**, wherever it is and however far the zoom (`live`), or its comments could not be read. Retyping a text puts its fields in the sidebar instead; letting the video go brings the list of all the videos back.
- **Pins on the picture can be picked, dragged and read** (the user, 2026-10-30: "comments should be easily selectable from video, I should be able to move their position by dragging, and on hover it should show the message"; written, NOT tested yet). **The cause:** on this page the pins were UNDER the video's click layer, so a hover or a press never reached them. `Storyboard.jsx` imports `StoryboardAllVideos.jsx` before `Storyboard.css`, so **`StoryboardAllVideos.css` loads FIRST and a rule of the same weight in `Storyboard.css` beats it**: `.sb-pl-pins { z-index:4 }` beat `.sb-av-pins { z-index:7 }`, and the click layer is 5. Now `.sb-av-cell .sb-av-pins`. A rule here that must win over `Storyboard.css` needs a heavier selector. Also: **a pin is the same size on screen at any zoom** (32 px, a wider invisible target round it; `--sb-inv` on the world, set once the view settles; it stops growing when far out), its tip on its point, so its message is readable (17 px) at the zoom the page is used at; **the message is no longer cut at the picture's edge** (`.sb-av-screen` has no `overflow`, the picture is clipped by its own `.sb-art`); **pressing a pin holds the video** where it is (`pickPin`), without moving it to the comment's second, so the picture does not change under the pointer. All of this is the All videos page only: on a board the pins were never under anything, and they still scale with the board.
- **A comment lets go when the video is pressed anywhere else** (the user, 2026-10-30: "when I select a comment and I click elsewhere in the video to play it, the comment should deselect itself"; written, NOT tested yet): `select` always puts the comment down, and every press on a video that is not on a pin comes through it: the picture (the click plays the video as well), the play button, the timeline, the title. So a press on a comment of another video needs no rule of its own. The video stays selected. The sidebar's rows are not on the video, so a click on one picks it as before; a right-click on a pin picks it (`onPinMenu`).
- **A pin opens into its message** (the user, 2026-10-30: "on hover over the comment show a beautiful animation like it expands smoothly to show the content of comment"; written, NOT tested yet; all pins, the boards' too: one component, `StoryboardPins`; the video editor draws its own). The message is no longer a box beside the pin: the pin IS the card. `.sb-pl-pin` is an anchor with no size on the point, `.sb-pl-pin-body` is what is seen, its sharp corner on the anchor, and it opens out of that tip: up and to the right, up and to the left when `.is-flip` (x past 60%: the pin is mirrored, its tip on its right). Hovered or picked, its width and height ease from 46 px to the size of the words in 0.36 s with a soft stop, the amber turns dark, the number stays as an amber (green when done) disc, the words fade and slide in just after; it closes in 0.22 s. The sizes are `max-content`, animated by `interpolate-size: allow-keywords` (Chrome 129+); a browser without it opens the card at once. The words are laid out at their final width from the start, clipped by the body, so they never re-wrap while it opens. A comment with no words does not open (`.has-text`). A picked comment stays open, with a blue border, and closes when it is put down.
- **A pin lasts for its scene** (the user, 2026-10-30: "the comment should last only for the scene where I commented, not the whole last half of video, just the scene"; written, NOT tested yet; on this page and on the boards, `showPins`). Before, a held video showed all the pins of its part, and a part can be half of the stitched video. Now a pin shows only while the video is on the scene of its second, from the start of that scene to its end, playing or held, and the picked one always. **A scene is a line of the board** (`sceneOf`, now exported by `lib/storyboardPlayer.mjs` and shared with the director: one caption and what it shows, e.g. "Assigned to individuals"; a duplicate's is the line it was copied from), not a slide: the slides of a line are its beats, about a second each. `sceneAt(frames, timeline, t)` -> `{from, to}`; a video's scenes come from its script (`scripts` in `Stitched`). A comment's At moved to another second moves it to that second's scene. **The video editor is as it was**: a pin there is on the picture from its second to `COMMENT_SHOW.after` (3 s) after, so its inspector keeps saying that (`byScene` of `CommentPanel` is off there).
- **To look at:** the join between two parts is a 0.45 s cross-fade, not the engine's glide (so "one continuous video" is not yet as smooth as one run; a part can open on the very picture the one before ends on: `joins`, see "From the missions to the tablet, no fade"); exporting the stitched video as one MP4 (each part exports with
  `npm run export:storyboard -- --video <board> --line "<part title>" --exact`; the files can be joined with ffmpeg concat); the editor cannot host the stitched video itself.

## Comments on a video (the user, 2026-10-29: "add a way to add comment to the video ... a point I can place ... deleted right clicking it ... or selecting and hitting delete on the right inspector")

Written, **not tested**. (Since 2026-10-30 the comments are on the board too, before going to the video editor: see "A video's right-click menu, and the comments on the board" below.) In the video editor (`components/StoryboardVideoEditor.jsx`): the **Comment** tool (**C**, or the bubble button after Text) and a click on the picture puts a **numbered pin** there; the right inspector then has the **Comment**
section (`components/StoryboardCommentPanel.jsx`): the words (saved as typed), Done, X, Y, the second (At), "Go to its second", and a red **Delete**. **Right-click** a pin (or its mark on the ruler) for Delete / Mark as done / Go to its second;
**Delete / Backspace** with a pin picked deletes it too. Dragging a pin moves it (one Undo step). A pin never moves the playhead and is never part of any video, export or clip (editor only).
- **Data:** `edits.comments[<video title>] = {items: [{id, x, y, at, text, done?, created}], updated}` (`lib/storyboardComments.mjs`; x, y in the 1600 x 900 stage px; `at` the second it was placed on; the newer list wins on a merge, as the layers do);
  in the board's own file, Undo / Redo, Export / Import. Not copied to the other boards.
- **Shown** from one picture before its second to 3 s after it (`COMMENT_SHOW`); the pin that is picked is always shown, faded.
- **A comment marked done is not shown** (the user, 2026-11-03: "when a comment is marked as done don't show it in the video unless it's not done"; written, NOT tested yet): its pin is on no video, on a board, on All videos or in the editor, picked or not, so it leaves as soon as it is marked (`showPins`, `isCommentShown`, `placePins`). The comment itself stays: All videos' list and the editor's ruler still have it, green, and a click there picks it, so **Done** can be unticked and the pin comes back. A board has no list of comments: go through one of those two. `vcomment-set … done=false` does the same.
- **For Claude:** `node scripts/storyboard.mjs vcomments [<video>] [--video <board>]` lists them; `vcomment-add <board> <video> <second> <x> <y> "<words>"`, `vcomment-set <board> <video> <n|id> [text="…"] [done=true|false] [at=…] [x=…] [y=…]`, `vcomment-rm <board> <video> <n|id>`.
- Tests written, not run: `node --test lib/storyboardComments.test.mjs`, `lib/storyboardAllVideos.test.mjs`.

## A video's right-click menu, and the comments on the board (the user, 2026-10-30)

"The comments should be in /storyboard before going to video editor. Double clicking should let me edit it without changing how it was, and without opening the video editor. The video editor should open
if I right click the video, and it should show multiple options like delete, duplicate, export, and take to video editor." **Written, not tested** (nothing was run: no build, no browser).
- **Double-click on a video on the board** = what it was before the editor (2026-10-14/21): a text is retyped in place (with the text editor's box and the sidebar's fields), a color part is picked in the
  sidebar's inspector. It no longer opens the video editor (`StoryboardPlayer`: `onDoubleClick={retype}`; there is no `onOpen` any more).
- **Right-click on a video** (`openMenu` in the player, `videoMenu` / `ctx.video` in `Storyboard.jsx`): the video stops and is picked (the sidebar is its inspector), then the menu:
  - **Open in video editor** (`at <second>`): the editor opens where the video is.
  - **Add a comment here**: a pin where you right-clicked (disabled off the picture), at the second the video is on; it is picked and the keyboard goes to its words in the sidebar.
  - **Duplicate**: a video of a line of videos (a *cell*) is copied whole, with its slides, as a video right after it (`duplicateVideo`); the video of some lines (a *run*, e.g. the one at the end of a
    row) is made of the lines it plays, so **its lines are copied** (each right after its own; the copies are lines of slides); a run standing on a line of videos (a shelf) is disabled: a video stands once there.
  - **Export as MP4** (development only, like the sidebar's Export): starts the usual export (1920 x 1080, 30 a second; the sidebar's Export section chooses others), "Stop the export" while it is made.
  - **Delete**: a cell: the video and all its slides go to the Trash (Undo takes them back); a run: it and its lines go to the Trash; a run on a shelf: it is **taken off that line** (`setLineShelf`),
    its lines are untouched (a detailed video, which stands only on a shelf, is then gone until Undo).
- **Comments on the board**: the player draws the comments of its video as numbered pins over its picture (`pins` prop: `{list, picked, pick, move, menu}`, `.sb-pl-pin`), in the picture's own 1600 x 900 px so they
  scale with the board. While the video is on a scene only that scene's pins show, playing or held (see "A pin lasts for its scene", in "All videos"), and the picked one. They are in a layer beside the screen, so no export or clip
  has them (the export keeps `.sb-pl-screen` and `.sb-pl-layers` only). A press **picks** a pin (the sidebar is the same `CommentPanel` as in the editor; its "Open in the video editor" opens the video at its
  second with the pin picked), a drag **moves** it (one Undo step), **Delete** deletes it, **Esc** puts it down, right-click: Open in video editor / Mark as done / Delete the comment. The data is the same
  `edits.comments[<video title>]` (`lib/storyboardComments.mjs`), so a comment placed on the board is in the editor and the other way round. `commentOps.addTo / changeIn / removeIn` take the video's title; the
  title-less `add / change / remove` are the editor's video, else the one whose pin is picked (`pinSel`).
- **The Comment tool (C)** (the user, 2026-10-30: "no comment tool in /storyboard"): a speech-bubble button in the bottom toolbar of every board and of the All videos page. With it on, a click on a video's
  picture (instead of playing it) puts a pin there, at the second the video is on, picks it (the keyboard goes to its words in the sidebar) and puts the tool down; Esc, C or V leave it sooner. `commentTool` and
  `pins.add` of `StoryboardPlayer`; the cursor is a crosshair (`.sb-root.is-commenting`).
- **The All videos page (`/storyboard?video=all-videos`)** has the same (it was the page the user was on when the first version only had it on the boards): `StoryboardAllVideos.jsx` keeps the edits of the boards it
  shows (`store`), shows a change at once and keeps it in the board's file 0.4 s later (`apply`, `changeBoard` from `Storyboard.jsx`; it returns `{rev, edits}`). **Double-click** = retype a text in the part that is on
  (`api.retype` of its player; its text editor's box is on the picture, its fields in the sidebar; the text, the look and the box are kept in that board). **Right-click** = Open in video editor (the board in a new tab, the
  editor reopened at the part and the second: `openInBoard`), Add a comment here, Export this part as MP4 (dev), Open its board. A video there has no Duplicate / Delete (a video is its board's own). **Pins** are over
  the click layer (`.sb-av-pins`), keep their comments in `edits.comments[<the part's title>]` of that board (so the board's video editor shows them), a press picks one (the sidebar's Comment panel), a drag moves it,
  Delete deletes it, right-click: Open in video editor / Mark as done / Delete the comment.
- Looked at in the browser on 2026-10-30 (the user lifted "no testing" for it): the right-click menus, a comment placed from the menu and with the tool, typed, moved, marked done, deleted, the double-click retype on
  a board and on the All videos page, the editor opening at a comment's second, the build. Not run: Export, Duplicate / Delete of a video at the end of a row, `scripts/storyboard-text-qa.mjs`.
- `scripts/storyboard-text-qa.mjs` opens the editor through this menu now (it used to double-click). Not run.

## Variations of a video (the user, 2026-11-03, on the All videos page: "make me an other variation of this video (variations should show up on the right side inspector with dropdown between comments/the variations)")

Written, **NOT tested** (nothing was played or built: the dev server was running, and a build would write into its `.next`). A board's videos can be played another way, picked in the inspector of the All videos page.
- **The data:** `edits.variations` = `{list: [{id, name, look}], active, at}` in the board's file (`lib/storyboardVariations.mjs`: `variationsOf`, `activeVariation`, `addVariation`, `setActiveVariation`, `renameVariation`, `removeVariation`, kept by `normalizeEdits` and `mergeEdits`, the newer copy winning). Variation 1 (`v1`) is the video as it is made and is not stored. `look` names one of `LOOKS`, what the variation changes in how the video plays: it is put in the video's profile (`withVariation` in `StoryboardPlayer`, over `profileOf` and `withSpeed`), so the one picked plays EVERYWHERE the board's videos play: the board, All videos, the video editor, an export. The variation is the board's, so it is the stitched video's and each of its parts'.
- **The inspector:** a selected video's sidebar on the All videos page has a dropdown, Comments | Variations, next to its name (`sideHead`, `variationsPanel` in `components/StoryboardAllVideos.jsx`, kept for this browser: `storyboard:all-videos:inspector`). Variations lists them (the one that plays is blue), a click plays one, × deletes one, "+ New variation: …" adds one with a look and plays it; kept in the board's file like a comment (`apply`). A comment picked on the video shows the Comments again.
- **The CLI:** `variations`, `variation-add <look> ["<name>"]`, `variation-use <id>`, `variation-name <id> "<name>"`, `variation-rm <id>`, with `--video <board>`.
- **Each variation has its own comments** (the user, the same day: "Yes, separate them"): Variation 1's are kept by the video's title, as they always were; another's under `"<title> [v2]"` (`commentKeyOf` in `lib/storyboardVariations.mjs`). `commentsOf`, `addVideoComment`, `updateVideoComment`, `removeVideoComment` (`lib/storyboardComments.mjs`) read and change the ones of the variation that plays, so the board's pins, the video editor, the All videos list (its header names the variation) and the CLI all follow it; switching the variation switches the list. Deleting a variation keeps its comments in the file, and its id is never given to a new one (`addVariation` skips an id that has comments). `vcomments` lists every list in the file, another variation's as `<video> [v2]`.
- **Increased Efficiency has Variation 2** (`v2`, look `middle`), and it is the one that plays.

**`middle`: the words in the middle first** (the user, the same day: "our second variation I want to show text in middle then go to the right, so middle with gray background, then go to the right and show art to the left with fade in"; asked, for **every new sentence**). Every slide that brings new words over the software is played in two: first the gray of the words' side covers the whole picture and the words are written in its middle; then the gray goes back to its side, the words glide with it to their place, and the software fades in at the left. Scenes that keep the same words go on as before (the claim and the close of Increased Efficiency say one sentence). A title, a slide with no words' side (the tablet alone in the middle), and a slide whose time is drawn by the clock (pops, a pulse, a code, a stagger, a landing, posted missions, a film) are left as they are.
- **The director** (`directorOf`, `profile.middle`): before each such slide a copy of it (`~middle`), which is the slide but for what is drawn over the software (outlines, a timeline) and the cursor: so the copy and the slide are the SAME in every other layer (same signature: the pen is not in it), and the move between them shows the copy's pieces (B's are hidden) with nothing animated by the engine. The copy has the pen, the slide none; the copy takes the slide's `intro` / `joined` (it opens a part now, and on the All videos page the cross brings the gray in). What the slide before went on to (a zoom, another screen, the old words going) happens in the move into the copy, under the gray coming in. The copy's move is `cover`, the slide's is `reveal`, both on Easy Ease at `influence` (`LOOKS.middle.profile`: 0.76 s, 0.76 s, 70%, Increased Efficiency's one speed); the slide keeps its own hold if it had one, at least `reveal + still`. A list scrolled by the time keeps its two slides (`scroll`).
- **The engine** (`middlePlan`, `middleAt`, `midSetUp`, `middleOwn`, `midCopies` in `components/storyboardPlayerDom.js`), by the clock: on the copy's slide a copy of the panel (`.sb-mid`, z 900, its look as the gray side has it) is stretched from where the panel is to the whole picture (its right edge staying), its opacity coming in over the move into the copy; the words are over it (z 901); the software is at 0 under it while the words are written; in the move on to the slide the box goes back to the panel's and the software's opacity to 1. All of it is given back after, before a move is got ready (`prepare` measures the slides as they are) and before a slide is laid out again.
- **On the same screen, a rectangle and no gray** (the user, the same day: "if the text shown like in same scene we don't have to go to gray background, just put it in art area with rectangle background on it and fade out and start action"): when the slide before shows the same screen (`uiOf`: the same structure of the software, so a zoom in or out on one tablet is the same screen; the first slide of a part when it is the picture the part before ends on, a `/before` slide), the copy is a `card`: the software stays as it is, the words are written in the middle of the software's side (from the picture's left edge to where the gray side starts), on a rounded rectangle in the gray side's paint (`.sb-mid--card`, `CARD`: 30 x 22 px round the words' box, corners of 22, a soft shadow; `paintOf`); the rectangle comes in with the move into the copy; **the gray side keeps the words before all that time** (the user, 2026-11-04: "it shouldn't remove the right side brother, when it fades out from center then fade in on the right"): a copy of them over the copy's slide (`keepBefore`, `midBefore`), made from the slide before's words in the move into the copy, or, after a jump on the timeline or for a part's first slide, from that slide laid out on the player's hidden slot (`wordsLaidOut`, the `meter` of `measure`; `before` of the plan: the slide before, or the board's slide before it, the part before's last: `slideBefore`). Always a copy of the real words as the video lays them out, so their box, place and look are the ones they have on their own slide, the text editor's box (`vtext`) too (the user, 2026-11-04, on "Each Person Uses A Unique Code…" wrapping wider at the start of What it shows: "this one changed it size why? it should always be same size, on edit and when transitioning"; the first version wrote the words before into the new slide's words box, which has the default width); in the move on to the slide the rectangle and the words on it fade out in its first half, and on the gray side the words before go and the new ones come in ('swap-out', 'swap-in'), then the slide goes on (its outlines, clicks, the queue). In Increased Efficiency the gray is for a new screen only: the phones, the team board, the timer's mission alone and the picture of the three people; every other sentence is a card (worked out from the screens, not played). In the move into a gray copy, the words before fade where they are, never gliding to the middle; into a card they stay (the words' case at the top of `prepare`'s loop).
- **The words are LAID OUT in the middle** (`centerWords`, the last step of `layoutSlot` on a copy; the user, on a picture of the first try with the words still at the right: "center the text bro"). The pen writes on a canvas of its own (components/storyboardHandwriting.js, z 9000) placed where the words are when it is made ready, and hides the words while it writes, so moving the words by the clock left the writing at the right. Laid out in the middle, the pen is made ready there, and the move on to the slide glides the words to their place as the engine glides any words that move (`slide`; on a zoomed tablet the copy of them over the new slide, `overPanel`, the same way).
- **Not done:** nothing was played. Things to look at first: the gray coming in over a zoom (Schedules, Reward Points, the closed missions), the words' copy on a zoomed tablet, the first slide of a part on the All videos page, and the avatars of the queue right after "Teams Are Constantly Guided" (their first step starts in the last 0.06 s of the reveal, on the slide that is hidden then).

**`focus`: one place for the words, Increased Efficiency's Variation 3, the one that plays now** (the user, 2026-11-04: "add another variation which make sense to you, keep same design overhaull, but better animations, better titles etc.. because it feels like I have to look left right center etc.. fix it please in the new variation"; written, NOT tested). The design as it is (the plate, the tablet, the gray side, Montserrat 26, the video's speed); what changes is where the eye has to go.
- **The words never leave the gray side**: no middle, no rectangle (no `~middle` copies: the look is `focus`, not `middle`).
- **Left-aligned** (`align`, `--sb-align` on the words of the gray side, `focusWords`): the lines start next to the software, not wherever a centered short line falls.
- **As high as what they are about** (`focusWords`, `focusYOf`, `info.focus`): the slides that say the same words one after the other in a scene are a group, and the first of them with yellow outlines is the one its words stand as high as (the outlines' middle, measured as the video lays that slide out: on the slide itself, or on the slot never shown, `meter`; kept per layout, `focusMemo`), `margin` 70 px inside the picture. So the words are already at the outlines' height when they are written, the outlines pop beside them, and the eye goes straight across. A scene with no outline keeps its words in the middle of the side; a big board's band is left as it is.
- **Word by word, not a pen** (`reveal` anims, `revealWords`, `wordSpans`): each word fades in and rises 0.35 em over 0.42 s, one after the other, the last one in when the pen would have been done (the scene's time is the same: `animSeconds` of the pen it replaces). The words are spans made once in the words (`data-sb-words`, `.sb-w`, inline-block, the spaces between them kept, so the lines wrap where they did).
- **Titles** (`profile.focus.title`, the title branch of `fadesAt`): the words rise one after the other, 0.11 s apart, 0.6 s each, 0.45 em, and the title pushes in by 2.5 % over its hold. A title that goes grows from the size it is (`scaleNow`; it went from 1, which is still the size every other video's title rests at).

- **Variation 5, look `aside`: the second words over the art (the user, 2026-11-04, Increased Efficiency: "add a fifth option where we will have the following: the secondary text wouldn't replace the text to the right, rather show up in middle of art (or in a place where users might be watching) fades out and keep right side same", "I said fifth because there is another session working on a 4th variation"; written, NOT played by Claude):** id `v5` (`variation-add aside "Variation 5" --id v5`: `addVariation` takes a wanted id when it is free, and keeps the list in the order of the numbers, so the 4th, added later, comes before it). Added, it plays (as a new variation always does): pick another in the All videos inspector to go back.
  - **First and second words:** the words a screen comes with are written on the gray side as always. A sentence that comes after them on the SAME screen (`uiOf`) while they are on is a second one: a `~middle` copy with `card` (the variation `middle`'s rectangle in the paint of the gray side, in the middle of the software's side: `centerWords`, `midSetUp`, `middleAt`) writes it on the rectangle, the rectangle and it fade out, and the gray side keeps the first words all the time: the slide itself and the ones after it that still say the second words are `held` (the first words carried onto them, no pen; in the move off the card the kept copy of the first words, `keepBefore`, gives way to them with no dip). First words, never a card: a `/before` slide (its words are the next screen's), words after the gray side was emptied (`clearFirst`), a section's closing words (`closingScenes`, made from `closing: true` in the spec by `lib/storyboardVideos.mjs`). The rectangle comes in over the copy's move: a slide with a longer move of its own keeps it (the schedules going, then the missions moving back, before "Reward Points…").
  - **In Increased Efficiency:** "Each Mission Has A Unique Schedule" stays on the right while "Reward Points…" and "Timers Change In Color…" are written over the two missions and fade; "There Is No Need To Provide…" stays while "Each Person Uses A Unique Code…" is over the tablet; "Each Execution Duration Is Measured" stays while "The Best Performers…" and "Teams Are Constantly Guided…" are over it; the closing words are on the right. Every line of the board's videos (the detailed ones' steps on the same screen are second words too).
  - **Code:** `aside` in `LOOKS` (lib/storyboardVariations.mjs), the `aside` step of `directorOf` (after `middle`, before `focus`), `held` in its `info` and in the words' case of `prepare` (components/storyboardPlayerDom.js).

- **Variation 4, look `remotion`: the Remotion cut (the user, 2026-11-04, on the All videos page: "give me another variation ... in increased efficiency, use remotion for this variation, and just use our UI but everything should be changed to a way to convey message in a better way u think"; written, NOT played, NOT rendered by Claude):** id `v4`, "Variation 4 · Remotion cut" (`variation-add remotion "Variation 4 · Remotion cut" --id v4`); added, it plays. Not a way of playing the board's slides: a film of its own (about 1:21), made in Remotion with the product's pieces.
  - **Where it plays:** on the All videos page only. A board whose variation that plays has the look `remotion` and that has a cut (`CUTS` in lib/remotion/cuts.mjs; the look's `boards`, `looksFor`) is played by Remotion's Player (`@remotion/player` 4.0.539, components/StoryboardRemotionCut.jsx) in the cell's frame, with the page's own bar. What the page does with a video works: select, play / pause, the Comment tool (its comments are a part of their own, `"Increased Efficiency · Remotion cut [v4]"`; a pin shows in its sentence's scene, `sceneOfCut`), the inspector's list ("Go to its second" stops the cut there), a reload keeps the second. Right-click: Add a comment here, Copy the render command, Open its board. No retyping by double-click: its words are code. The board itself, the video editor and the board's MP4 export play the slides as Variation 1.
  - **The film:** components/remotion/EfficiencyCut.jsx (+ `.css`, classes `.rc-*`), every piece placed by **lib/remotion/efficiencyCut.mjs** as a function of the time (one place to change a sentence, a beat or a speed: what follows moves with it). The pieces: InteractiveMissionBoard (its frame, header and column titles with their counts; its own cards hidden), the missions as MissionChips drawn over it so they can go anywhere, PhoneShell, the personal code panel (`.adx-quick-code`, PersonalCodeKeypad with the key pressed lit), `.ev2-schedule`, `.iq2-mark`, the team's faces, the picture of the three people.
  - **What it changes, to tell it better:** ONE place for the eye: the software full frame, centered; the words always in ONE band under it (a short label, the chapter, at the LEFT of the narration's sentence, the sentence left-aligned, the two centered as one; word by word at 30 letters a second); no gray side. ONE thread: the same missions all the way (posted; Inventory Check and Order Supplies lifted out for their schedules, points and timer; Order Supplies turns red and is the one that rises to the top; Adam claims it with his code, Maya claims Safety Check, Adam closes his; two more are posted, an hour goes by and Ben, Maya and Adam take and close missions on their own; Closed is zoomed in, what each took outlined, then who; the count of missions each closed pops by their face, the best one ringed). Shown, not only said: "A Whole Team Can Share One Single Device" zooms from the picture into our tablet on its wall; "No Need To Provide Each Person With Their Own Device" is three phones going into the one tablet, their people staying at its left; the closing words are each person's shift with hatched idle gaps that close, the time won back outlined, another mission fitting in it; no logo after it. The initiative comes before what is measured. 
  - **The user, 2026-11-05 (written, NOT played or rendered by Claude):** "remove the logo at the end of the video" (the shifts go after the last words, the film ends 0.4 s later: `B.end`); "the blue text on top of the words put them to the left of the text and left align the text and center them", then "add a line between blue title and the text ... basicly left aligned but center horizontally of the comp with a vertical thin line on left and then blue text on its left" (`.rc-group`: the sentence left-aligned and centered on the picture by itself, a thin blue vertical line 26 px at its left, growing from its middle as the label comes in, `.rc-rule`, and the label 26 px at the left of the line, both out of the flow; each sentence brings its label and takes it away, so "One device" goes and comes again between its two sentences; the double-click's text box is left-aligned on the sentence, right-aligned on the label); "when I introduce a new scene: show words in middle then pull down to show art": at every new scene (the phones, the team board, the two missions alone, the tablet of the priority, the picture, the shifts; not the picture zooming into the tablet, the code, the initiative, the durations, the performers: the same art going on) the art there is goes as one (`.rc-art`, `artAt`), the words are written alone in the middle of the picture, held 0.4 s, then pulled down to the band in 0.76 s as the new art comes in from 70 px above its place on the same curve (`sceneIn`, `bandLift`, `INTRO`, `BAND` in lib/remotion/efficiencyCut.mjs); the new art is put in its place unseen, so the two missions no longer glide out of the board and back (`jump`), and the action starts once the art is in; "center the tablet" (the priority, zoomed 1.35): the camera is on the middle of the tablet's frame, the Open column at its left (`CAMS.open`). The durations' zoom on Closed is still on its column.The title strikes "Micro-Manage" through in yellow.
  - **Speeds:** Increased Efficiency's one speed (0.76 s, Easy Ease 70%), missions posted 0.15 s apart / 0.34 s, faces 0.09 s apart, a rise 1.03 s pulled to the right, the words gone before the picture changes.
  - **The band behind the words, in every Remotion cut (the user, 2026-11-10, on Increased Efficiency's Variation 6: "the faded color behind title shouldn't be faded, should be a solid", then "solid edges I mean (meaning shouldn't be same color gradient as background just trimmed)"; written, NOT played):** `.rc-band-shade` (components/remotion/CutParts.css) was the background's own dark fading in over the art's bottom; it is still the background's dark blue (a flat gray band was tried first: "dude u made this a different color not same as dark blue"), `.rc-bg`'s very gradient laid out over the whole stage and seen from y 744 down, so the band cannot be told from the background and the art is just trimmed by a straight line, two lines of words having 34 px over and under them (keep the two gradients the same). Two things the straight edge showed, both the user's the same day: "there is a seam here" (the tablet's shadow, 0 30px 50px, went under the edge and was cut along a line: it is 0 8px 12px now, ending over the band; Improved Quality's mission over the band, `.rc-iq-mission.is-under`, the same; any shadow of what stands over the band has to end before y 744) and "there is a small gap under the title background" (art running under the band showed as a thin line at the picture's bottom: the band goes past the stage's bottom, and, "same for left and right side", then "still gaps in left, right", past its two sides: 400 px each way, since the All videos page shows more of the picture than the 1600 x 900 stage at its sides and art that runs out of the stage, a tablet zoomed in, was seen beside the band). `shadeAt` (lib/remotion/cutCore.mjs) takes it away under the opening title (it comes in as the title goes) and, at a new scene, while the words are alone in the middle of the picture (it goes and comes back with the art).
  - **Rendering it:** the Remotion project `D:\Documents\Saas\videos` has the composition `IE-Cut` (src/ie/IECut.jsx wraps the site's component; `npm run render:ie` -> out/increased-efficiency-cut.mp4; its `remotion` is aliased to that project's copy, scripts/rspack-alias.mjs).
  - **Retyping its words (the user, 2026-11-05: "is it possible to do it right now in the website double click" -> "Yes, build it"; written, NOT tested):** on the All videos page a double-click on the cut's sentence, on the label over it or on the title stops the cut and opens a text box in their place, with their look (Enter keeps them, Shift+Enter a new line, Esc leaves them as they were; emptied, the narration's words come back). They are kept in the board's file, `edits.cuts['IE-Cut'] = {words: {<sentence id> | '<id>:kicker' | 'title': text}, at}` (lib/remotion/cutWords.mjs; cleaned and merged by lib/storyboardEdits.mjs, the newer copy wins), and the cut is made again from them (`makeCut(words)` in lib/remotion/efficiencyCut.mjs, the Player gets them as input props): a longer sentence takes longer to write and everything after it comes later (comments keep their second, so a pin after a longer sentence can fall in the scene before). The MP4 render reads the same file when it bundles (src/ie/cutPlan.js in the videos project). CLI: `cut-texts`, `cut-text <key> "<words>"` (" / " between lines, "" for the narration's), `--video increased-efficiency-v3`. Only these texts: the missions' names, the schedules and the names on the cards are the product's data in the plan. **A new line with Shift+Enter in any of them, the blue label too (the user, 2026-11-10: "add a way to add a new line using shift+enter to the title"; written, NOT tested):** the sentence and the opening title keep the lines they are typed on; the blue label did not (its lines were joined and split again by themselves): typed on several lines it now keeps them (`kickerLines` in `say`, lib/remotion/cutCore.mjs; `kickerLines` in components/remotion/CutParts.jsx), typed on one line it is still split in two by `labelLines`; every cut (`cut-text <id>:kicker "Line one / Line two"` in the CLI).
- **Improved Quality's Variation 2, look `remotion`: its Remotion cut (the user, 2026-11-05: "now work on a new variation improved quality same way we have increased efficiency with remotion etc.. same style as variation 4 increased efficiency"; written, NOT played or rendered by Claude):** id `v2` on improved-quality-v2, "Variation 2 · Remotion cut" (`variation-add remotion "Variation 2 · Remotion cut" --video improved-quality-v2`); added, it plays on the All videos page; the board, the video editor and the export play the slides as Variation 1. About 2:08.
  - **One style for every cut:** what Increased Efficiency's cut and this one share is lib/remotion/cutCore.mjs (the one speed, the band, `story(words, {title})`: `say`, `sceneIn`, `after`, `mark` with a `within` window, `finish` → `artAt`, `bandLift`, `captionAt`, `marksAt`, `titleAt`, `sceneAt`, `textOf`; `cutMaker`) and components/remotion/CutParts.jsx + .css (`CutFrame`: the stage, the title with its words struck or underlined in yellow, the art as one layer, the outlines, the band; `CutVideo`: a clip played by the cut's clock, a `Sequence` while it runs, a `Freeze` while it holds; `.rc-device`: a tablet in the flat black frame). A change there is a change of both films.
  - **The film:** lib/remotion/qualityCut.mjs (every beat, place and state by the time; `makeQualityCut(words)`) and components/remotion/QualityCut.jsx + .css (`.rc-iq-*`). Its pieces are the Improved Quality demo's own, given their state by the plan: the Team Board with the Knowledge Base over it (dimming it as it comes), the mission "Mission Details" by itself (`StoryMission`, opening from its summary card, its window scrolled as the demo does, a Spanish copy crossfading over it), the closed mission with Anna's and the peers' ratings (`IsoMission`), Team A's tablet and a phone with Business Proofs (`BusinessProofs`), the web Usage Report; their clips (Onboarding, the micro-training, the video proof) are played by `CutVideo` (the panels take a `Video`, components/ImprovedQualityV2Panels.jsx).
  - **Its story, one mission all the way (Opening Quality Check):** the title ("Quality & Precision" underlined); new scenes, each opening on its words in the middle: the Knowledge Base, the mission, the ratings, what the managers see, the web report, the closing words; on the same art: the alert, the link, the translation, step by step, the micro-training, the proofs (outlined), the photo, the video, the self rating, the peers, any device, the tour, the remote tour, who, when. The board's words as they are, put on one or two longer lines for the band. The closing words show the finished mission (the guidance) beside the tablet with its proofs (the oversight), each outlined.
  - **The mission is a big 9:16 panel, its words beside it (the user, 2026-11-05: "this here should be a 9:16 ratio not as small as this"; written, NOT played):** the demo's 360 × 640 panel at 1.35 (486 × 864 on the 1600 × 900 picture, at x 172), nearly the picture's height, so a band under it would cover it: its nine sentences (instructions to the video proof) stand BESIDE it, on the board's own short lines, the sentence's left edge at x 972 and its middle on the picture's middle, the label and its line at its left as in the band (`MISSION`, `MISSION_AT`, `SIDE_WORDS`, `side` of `say` / `sceneIn` in lib/remotion/cutCore.mjs). Opening the mission, its words are written in the middle as at every new scene, then glide to the right (`slideAt`) as the mission comes in from the left (`artAt`'s `x`), as Increased Efficiency's "words in the middle" variation did; the band's shade is off while words stand beside the art (`shadeAt`). Every other scene keeps the band.
  - **Variation 3, look `remotion-under`: the words UNDER a smaller phone (the user, 2026-11-05: "add another variation with text under the 9:16 phone, but smaller phone to fit 9:16 ration"; written, NOT played):** id `v3`, "Variation 3 · Remotion cut, words under the phone" (`variation-add remotion-under "…" --video improved-quality-v2`), the one that plays now. The same cut laid out another way: the mission is the same 9:16 panel at 1.03 (371 × 659 on the picture, in the middle of the room over the band, `MISSION_UNDER`), and its nine sentences are in the band under it like every scene's, on one or two longer lines (`MISSION_LINES`, the second of each pair); the intro pulls them down as everywhere. A look with `cut` (lib/storyboardVariations.mjs: `remotion` {}, `remotion-under` {layout: 'under'}; `cutLookOf`) is a Remotion cut; the layout goes into `make(words, {layout})` (`cutMaker` keys a cut by both), the Player's input props and the render (`cutLayoutOf`, `playingCutOf`, `renderCommandOf` in lib/remotion/cuts.mjs; the composition `IQ-Cut-Under`, `npm run render:iq-cut-under`). Variations 2 and 3 share the retyped words (`edits.cuts['IQ-Cut']`) and keep their own comments.
  - **The cursor, the menus and the purple lines (the user, 2026-11-05: "add a cursor to these animations, and if you can make the animation better please do it to convey message in a better way, clean the purple lines too sometimes they feel disconnected"; both variations; written, NOT played):** the demos' yellow hand (public/demo-hand.png) as in the storyboard videos (`Cursor` in components/remotion/CutParts.jsx, `CURSOR` in lib/remotion/cutCore.mjs; a cut has one if its plan has `cursorAt`). The plan lists its stops (`click`, `point`, `swipe`, `drag` in lib/remotion/qualityCut.mjs; 36 in 7 runs) and the picture says where each is, measured every frame (`spotAt`): words first, it sets off once they are written and glides at the one speed (0.76 s, on a slight arc), is there `lead` before a click (pressed, a yellow ring), points with its fingertip at an outline's bottom right corner as the outline pops out of it, swipes near a list's right edge as it scrolls, holds the rating's knob as it drags, stays on a screen from one thing to the next and comes in from the left of the words; it fades out (`leave`) before a screen changes, while a clip plays (Onboarding, the micro-training, the recording) and in the closing words. What it does is now how the software is reached: it opens the board's menu, then the Knowledge Base, then Onboarding; it opens the mission's card; ES, then EN; each Yes; the training's play, the quiz's three answers and Submit; Add photo; No and Add video; Rate, the knob, Submit Rate; Team A's menu, Business Media, a swipe through the proofs, the phone, a swipe there; Gallery View, a swipe through the report, who, when. A menu pops from its corner by the clock and stays open, unseen, until the cursor has left its item (`menuOf`, `--rc-menu`). The ratings' purple lines are the cut's own: ONE path from the card to each rating, measured on the cards each frame (so it starts on the card and ends on the rating while they move), round corners, drawn out of the card like a trim path just before each rating comes in (`placeLines`, `lines` of `isoAt`; the panel's `.iq2-line` pieces are not drawn in the cut). The cut is about 2:27 now (the cursor's moves take their time).
  - **Rendering it:** the videos project's composition `IQ-Cut` (src/iqcut/IQCut.jsx, src/iqcut/cutPlan.js reads the board's file; `npm run render:iq-cut` -> out/improved-quality-cut.mp4).
- **Increased Efficiency's Variation 6, look `remotion-storyboard`: the Remotion cut REDONE FROM THE BOARD All storyboards (the user, 2026-11-09: "redo the increased effeciency video based on http://localhost:3000/storyboard?video=all-storyboards, read the notes and what's in the slide and use remotion to redo the video"; written, NOT played or rendered by Claude):** id `v6`, "Variation 6 · Redone from the storyboard" (`variation-add remotion-storyboard "…" --video increased-efficiency-v3 --id v6`), the one that plays; Variation 4 is untouched and still in the dropdown. About 1:20.
  - **Where it comes from:** the row "Increased Efficiency · Variation 4" of All storyboards as the user reworked it (content/storyboard/all-storyboards.json: the row's order, the copies `#2` / `#3`, the slides deleted, the words retyped, the notes under the slides, the pencil drawings: a red stroke through words = "redo it based on my comment", a red circle with "POP" = pop it, yellow circles = what pops, a red cross = remove it, red arrows = the way a face goes, blue lines over the columns = the board's blue column tabs). Slide by slide what each one became is at the top of **lib/remotion/efficiencyRedo.mjs**. The board is not changed by it (it stays the user's plan).
  - **The film (made again the same evening from the row as the user reworked it, "redo increased effeciency video, use remotion and follow storyboard"; about 1:12):** in the row's order, ie-v4:1 to 12. The title (no strike) → **Automated assignment** "Missions Are Automatically Posted Exactly When Due" (four missions alone, posted one after the other, each timer from 00:00:00; **the user, 2026-11-10, "show missions as soon as Missions Are Automatically Posted Exactly When Due ends"; written, NOT played: the first one is posted the moment the last word is written, with no wait after it (it was about 1.2 s, `LEAD`): `B.post = assign.written`; the words go when they did**) → **Sense of urgency** "Mission Timers Change In Color To Create A Sense Of Urgency" (the cards grow 1.47, time goes by, "all green, then top two to orange, then top one to red": Inventory Check's timer pops once through orange and red) → **Automated prioritization** (the bottom one, Prepare Workspace, goes orange, then "move it 10% to the right then up then center. out, accelerate, up": out 10% of its width, up speeding up above the green Safety Check, back in; `RISE_T`, `RISE_PULL`; **changed by the user on the video, 2026-11-10, "move the missions to the right then increase time on all of them and make color of the mission to the right to orange"; written, NOT played: it goes out to the right FIRST, 0.45 s, and stays there, then time goes by on all four timers, 300 times as fast for 1 s, and the one at the right goes orange 0.7 s into it, its timer popping once, then it goes up and back in, 0.98 s: a `pull` event then the `rise` in `floatEvents`, `B.pull`, `B.priLapse`, `RISE_PULL_T`, `PRI_LAPSE`; then, "the move it again to the right and increase to red and move up": 0.25 s later the same once more, out to the right again, time goes by on all four, its timer goes RED and it goes up over the orange Order Supplies, under the red Inventory Check (`B.pull2`, `B.prepRed`, `B.rise2`); the column is Inventory Check, Prepare Workspace, Order Supplies, Safety Check from there on, on the tablet too, where Prepare Workspace is the second mission claimed (`PRIORITIZED`)**) → **Boost motivation** (closer, 1.96; "Pop the points out in all of them": the four missions' points pop) → **Individual recognition** (the four glide onto the tablet's Open column as it comes in round them; two missions already claimed and three closed, each with its person: `DONE`; the camera on Claimed and Closed, Open darkened; the five names pop) → **Measured execution** (the zoom kept; the five execution timers pop) → **Sharing devices**, then **Reduce cost** (two titles, the one at the RIGHT on the slide first: "always show the title on the right before the left one", "move the title to the right and show next coming from left"; the camera pulls back as the words go and our tablet goes onto the wall of the picture of the team as the picture comes in round it, ours staying on it with the very same missions: `SHARE_PHOTO`, `ON_WALL`; **the user, 2026-11-10, "There Is No Need To Provide Each Person With Their Own Device, this shouldn't last that long"; written, NOT played: that first title stays 1.5 s once written, not the 3.6 s `READ` gave it with nothing happening under it (`SHARE_READ`, the third argument of `hold`); the second title is as it was, and the film is about 2 s shorter**) → **Effective teamwork**, then **Seamless engagement** (into the tablet on the wall; the missions done fade, the four stay in Open; the three faces at the left; the top face goes up and across to the top mission, it is claimed, the face pops back in at the bottom; twice, then once under the second title; no code, no close) → **Instant update** (the picture of the three, each with a phone in their hands, `PHONES_PHOTO`; a yellow star pops on one phone, then on the two others: `STAR`, `Star` in EfficiencyRedo.jsx) → **Seamless flow** (the same picture; another phone's star, then the others') → **Self initiative**, then **Minimal downtime** (two titles; the board without its tablet, its blue column tabs, the faces' column at the left: each takes the top mission, works on it, closes it and pops back in at the bottom).
  - **The two pictures (the user: "use chatgpt chrome for the image of three people holding phones"; "this image with tablet in slide 8 should be recreated using gpt image too ... the transition from 7 to 8 should be seamless of the tablet going to wall and becoming the new image generated featuring exactly same missions on tablet"; on a first try with a new flat tablet: "it doesn't look like our UI", "the original looks so much more realistic", "maybe give it both new tablet, and original"):** made with ChatGPT in the user's Chrome (one chat, "Edit First Photo Tablet"), taken from its image at full size (shown 1536 px wide in an overlay in the page, captured in four overlapping zooms and stitched with PIL; the download button saves nothing here). public/storyboard-art/team-wall-tablet.jpg: Variation 4's picture (three-people.jpg) given with our app's tablet (public/storyboard/ui/tablet-board.jpg), the same real wall tablet at its slight angle, its screen our Team Board with slide 7's missions (Open: Inventory Check red, Order Supplies and Prepare Workspace orange, Safety Check green; Claimed: Wipe Down Counters Adam F, Count The Cash Drawer Maya R; Closed: Restock Front Desk Ben R, Clean Break Room Adam F, Empty The Bins Maya R). public/storyboard-art/team-phones.jpg: the three seen from straight above, far apart in a triangle (Maya at the top, Adam at the bottom left, Ben at the bottom right), each looking down at their own phone with our Personal Board on its screen (public/storyboard/ui/personal-board.jpg; the user, after a first one where they faced the camera holding their phones up and a second from behind side by side: "they should be looking at their phone without showing their faces to camera/phone", "in a triangle like far from each other", "maybe a top down view"). Both are also in D:\Documents\Saas\videos\public\storyboard-art\. Set at the top of lib/remotion/efficiencyRedo.mjs: `SHARE_PHOTO` {src, picture, `wall`: the four corners of the wall tablet's frame, measured on the picture, the bottom right one (behind Ben's head) from the edges} and `PHONES_PHOTO` {src, picture, `stars`: the middle of each phone's screen}.
  - **Our tablet on the wall (the user, of ChatGPT's tablet in the picture: "the tablet here still doesn't look good"):** OUR tablet stays on the picture's wall for the whole slide (`ON_WALL` 1): as it goes onto the wall it is bent to the wall tablet's corners (`skewAt`: the matrix that takes our frame to them, the more the closer it gets; the tablet and its missions are one layer for it, `.rc-onboard`), so it covers the picture's own tablet exactly, with the very missions and live timers of slide 7, a little warmer and dimmer in the room's light (`wallToneAt`: brightness, saturate, sepia). Ben's head is in front of the wall tablet's bottom right corner, so it is drawn over ours again: public/storyboard-art/team-wall-tablet-front.png is the picture with only his head (cut out with numpy / scipy: the dark pixels joined to a point in his hair, in a box round that corner, holes filled, the tablet's own black edge above and at the left of his head left out, a 1.2 px soft edge), `SHARE_PHOTO.front`, drawn with the picture's own move (`Photo front`, `.rc-photo--front`). At slide 9 our tablet comes out of the wall the same way back.
  - **The words (the user's note on the slides, "for all slides": "move the title from left to center then to right"; then, having watched it: "the titles shouldn't move the way it moves right now, it should move slowely more, and doesn't cross each other, and it should show only the blue title at first then the white comes it with the animation we had. also the first title should be typed the same way without moving"):** the blue label and its thin line come in ALONE from the left, slowly (0.85 s, 170 px), the white words are then written word by word as every cut writes them, and once the scene is done the whole goes on to the right, slowly (0.75 s), fading; two titles on one slide: the one at the RIGHT on the slide first, the second comes in only once the first has gone (they never cross). The opening title is written word by word where it stands and fades, with no move. It is a mode of the shared core, opt-in: `story(words, {slide: true})`, `SLIDE` in lib/remotion/cutCore.mjs, `SlidingBand` and `TypedTitle` in components/remotion/CutParts.jsx; Variation 4 and Improved Quality's cuts are not in it. No outlines in this film: what the slides circle POPS (`PULSE`, `popIn`, `--rc-who-s`, `--rc-exec-s`). The film is about 1:47 with the slower words.
  - **The transitions are 30% faster (the user, 2026-11-10: "make all the transtions after the title finishes faster by 30%"; written, NOT played):** what takes the film from one title to the next, from the opening title on, takes its time divided by 1.3. The titles' slide: in 0.65 s, out 0.58 s, the white words 0.09 s after the label (`SLIDE` in lib/remotion/cutCore.mjs; they were 0.85, 0.75, 0.12; this film is the only one with sliding words). The picture's side, in lib/remotion/efficiencyRedo.mjs: `QUICK` 1.3 is the one number, `TR` = M / QUICK (0.58 s: the camera going closer or back, the tablet coming in round the missions and the missions landing on it, the pictures and the board without its tablet coming in and going, the names and execution timers going back to themselves as their words go), `TR_WALL` = INTO / QUICK (0.77 s: the tablet onto the wall of the picture and out of it). **What a scene DOES keeps the one speed (M, 0.76 s):** a mission posted, pulled, risen, claimed, closed, a face going to its mission, a pop, a star; the words are written as fast and read as long as before. To undo it: `QUICK` 1 and `SLIDE` back to its old numbers.
  - **More shadow under the missions on the tablet (the user, 2026-11-10: "add moooore shadows to missions in tablet in all scenes"; written, NOT played):** in every scene the tablet is in (slides 6 to 9, on the wall too), in components/remotion/EfficiencyRedo.css, in the card's own px: at rest `0 5px 12px` at 32% + `0 1px 3px` at 26% (it was the board's own `0 1px 9px` at 11%; it ends 17 px under the card, 18 being between two missions of a column, so never on the next one); moving, that + `0 16px 30px` at 44% + `0 4px 9px` at 28% (it was `0 12px 34px` at 19%), times `--rc-air`, how much the mission is off the board (`air` of `cardAt` in lib/remotion/efficiencyRedo.mjs: up over the first quarter of the move, back over the last), so the shadow never jumps when a mission leaves or lands; stood out (Claimed and Closed while the camera is on them, `--rc-lift`) `0 12px 28px` at 42% (was 10 / 26 at 30%). The missions on the dark (the four alone, the board without its tablet: `--rc-alone` 1) keep the shadow they had. Variation 4's cards (EfficiencyCut.css) are not touched.
  - **The mission that moves is on top, with its avatar (the user, 2026-11-10, with a picture of the last scene: a mission going to Closed drawn UNDER the small avatar sitting on the mission already there; "the mission moving should be on top with it's avatar"; written, NOT played):** the faces were a layer of their own over every mission (`.rc-face`, z 14), so a face sitting on a mission was drawn over a mission passing by. In this film the missions and the faces are now ONE layer (`Faces` is inside `.rc-cards`, components/remotion/EfficiencyRedo.jsx, `STACK`), from the bottom: a mission at rest 2, a face sitting (on its mission, or in the team's column) 3, the mission that moves 4, the face that moves 5. On the tablet and on the board without it. The faces are never there while the tablet is bent onto the wall, so being inside `.rc-onboard` changes nothing for them. Variation 4 is not touched.
  - **A title and its action (the user, the same day, having not seen the change above and saying what the transitions are: "action after title end it should start as soon as the title ends showing up and .3 seconds title going away after action ends"; written, NOT played):** on every slide of this film **the action starts the moment the title's last word is written** (there was a wait after it, 0.7 to 1.5 s by the title's length: `LEAD`, gone), and **the title starts to go 0.3 s after its action has ended** (`GONE`, `acted(c, end)` in `build`; there was a still of 0.5 to 1 s after the action, and a title never left before a reading time, `READ`). What "the action" is on each slide, and where it ends: 2 the four posts (the last one in); 3 time going by (the red timer's pop settled); 4 the first pull out (the second rise landed); 5 the camera going closer, then the points (the last pop settled); 6 the camera going to Claimed and Closed, then the names (the last at its stayed size: `STAYED`); 7 the execution timers (the same); 9 the camera to the Open column and the five popping in, then the claims (the fourth person sitting; under the second title, the sixth); 11 the press (the third star gone); 12 the first claim (the fourth sitting; then the sixth). The rests between two people (`REST`, the CEO's "give me time to know what you did") are as they were. **A title with no action under it stays to be read:** slide 8's two (`SHARE_READ`, 1 s each once written: the user, 2026-11-10, "both should stay one second only"; they were 1.5 s and `READ`'s 3 s; written, NOT played) and slide 10's (`INSTANT_READ` 1.5 s once written: the user, 2026-11-10, "People Working From Separate Devices Remain On The Same Page, make this go away faster"; it was meant to be 1.4 s but `READ`'s 3.6 s won, the longer of the two being kept; written, NOT played).
  - **How it is wired:** a layout can be a cut of its own: `CUTS['increased-efficiency-v3'].layouts.storyboard` (its own `id` `IE-Redo`, so its retyped words are `edits.cuts['IE-Redo']`, its own `make` and `render`); `cutFor(board, layout)`, `cutOf(board, edits)`, `playingCutOf`, `renderCommandOf`, `cutPlanOf` in lib/remotion/cuts.mjs follow it; components/remotion/index.js gives the layout 'storyboard' to components/remotion/EfficiencyRedo.jsx (+ `.css`); /cut-stage, `cut-texts` / `cut-text` and capture-cuts.mjs too (capture-cuts keeps a row's own layout when it makes it again, `--layout storyboard|none` to choose; its own row: `--row ie-redo --title "…" --layout storyboard`).
  - **Rendering it:** the videos project's composition `IE-Redo` (src/ie/IERedo.jsx, src/ie/cutPlan.js `REDO_FRAMES`; `npm run render:ie-redo` -> out/increased-efficiency-redo.mp4).
  - **After the CEO's review of 2026-11-09 (notes: `docs/meetings/2026-11-09-ceo-review.md`, from the recording `E:\2026-11-09 23-58-41.mp4`; changed 2026-11-10; written, NOT played or rendered).** What he liked stays: the blue label then the white words, the way a face pulls a mission, the stars, the words at the bottom ("once you put a tablet, no way we're going on the right of it"). What changed, all in `lib/remotion/efficiencyRedo.mjs` (+ `EfficiencyRedo.jsx`, `.css`); the film is about 12 s longer:
    - **The four missions alone are big from the start** (`FLOAT_CAMS.whole` z 1.47, the size slide 3 had: "this needs to be bigger ... it's going to look beautiful like this").
    - **Slide 6, the names:** once popped they STAY 1.55 times their size, bold (a text stroke) and black until the words go (`NAME`, `nameAt`, `--rc-who-s`, `--rc-who-b`; "make them more pronounced, like black, like bold, these names"); the cards of Claimed and Closed get a deeper shadow and a thin edge while the camera is on them (`--rc-lift`; "make these missions visible", *not sure what he meant: Whisper wrote "the 3d"*).
    - **Slides 6 and 7, the yellow strip (the user, 2026-11-10: "execution timer move it to the left in Execution Duration Is Measured Per Mission, make it bold and put a yellow strip behind it for both execution timer and names too before this one"; written, NOT played):** each name of slide 6 has a yellow strip (`#ffec00`) behind it once popped, in with its bold (`--rc-who-b`; black is now the letters' fill, not a filter, which would blacken the strip). On slide 7 each execution timer, once popped, STAYS 1.3 times its size, bold (a text stroke), on a yellow strip, grown from its right edge and moved 8 board units to the left so it is clear of the timer pill, until the words go (`EXEC`, `execAt`, `B.execsEnd`, `--rc-exec-s`, `--rc-exec-b`; both go through `staysAt`). The size, the move and the strip are in `components/remotion/EfficiencyRedo.css`. **The strip comes from left to right (the user, the same day: "make the strip comes from left to right"):** it is a box of its own behind the letters (`::before`), drawn from its left edge to its right in 0.45 s as the pop starts (`STRIP`, `--rc-who-w`, `--rc-exec-w`) and fading with the words at the end (`--rc-who-o`, `--rc-exec-o`).
    - **The art has the same room over it as under it, and the color behind the title is there only when something goes behind the title (the user, 2026-11-10, with pictures of the team's picture, the whole tablet and the tablet a little closer: "fix the issue of spacing, the title should stay where it is, but the art needs to be fixed to have the same space between it and the title and it and the top. the backgorund behind the title should show up only when there is an intersection of something behind title"; written, NOT played):** the words do not move. The art was centered on `ANCHOR.y` (367): 35 px over the tablet, 90 between it and the letters. Its middle is now the middle of the room between the picture's top and the top of the title's capitals (`WORDS_TOP`, 787.6): the whole art of THIS film is drawn `ART_DY` (27) px lower, by a transform on `.rc-redo` (EfficiencyRedo.jsx); every place in `efficiencyRedo.mjs` is as before, in the art's own space, and what is told from the picture's edges adds `ART_DY`. So the whole tablet, both pictures and the four missions alone have about 62 px over and under them. Two things were not centered on `ANCHOR` and are now: the tablet a little closer at slide 9 (`CODE_CAM`, the middle of its FRAME; Variation 4's `CAMS.code` is centered on the columns, which put the frame's top out of the picture: now 22 px over and under) and the board without its tablet (`LANES.y`, computed: 67 px over the tabs and under the missions; it was 30 and 95). The closer looks that fill the picture (Claimed and Closed, the points) still run under the words, as before. **The band's color (`.rc-band-shade`) is this film's own `shadeAt`:** 0 unless the lowest edge of the art (the tablet's frame, a mission) is behind the title, coming in as that edge goes from `SHADE.from` (16 px over the capitals) to the capitals; so the tablet's shadow is no longer trimmed at y 744 when nothing is behind the words. The other cuts (Variation 4, Improved Quality's) are not changed: `ANCHOR` and `story`'s `shadeAt` in cutCore.mjs are as they were.
    - **Five avatars** (`PEOPLE` of the redo: the three of the pictures + `sam` public/avatars/03.png, a Black man, and `leo` 04.png; "let's do five avatars here", "find me a Black guy"; the two wear a white T-shirt, not the red uniform). `TEAM` is the tablet's column from the bottom, `LANE_TEAM` the last scene's (the other way up, so the one left on the tablet works there).
    - **A person sits on their mission** (`crew`: `claim`, `close`): up and across to the top mission of Open (`GO`), it is pulled to Claimed with the face at its edge (M), then the face goes to the name's place on the card and sits there, small (`SIT`, `spotOf`; "I want him to go back and sit here", "where the name is"); the name is not written while a face sits there. To close: out of there to the card's edge (`COME`), the mission pulled to Closed, sitting on it again. Nobody goes back to the column, and the column does not close up.
    - **Missions keep loading:** `LOAD` s after a taken mission lands, a new one is posted at the bottom of Open (`BOARD_LOADS`, `LANE_LOADS`; "constantly loading a mission ... this loading is very important").
    - **One move at a time:** the next turn starts `REST` s after the person before has sat ("after he sits there, you'll pull the next one, give me time to know what you did", "you're too fast", "why did it move at the same time ... orderly movement").
    - **The order, on the tablet and in the last scene ("one, one, two, two, one, one"; "repeat the five actions here"):** two people claim, each closes theirs, THEN the second title is written and two more claim; four work, one is left in the column.
    - **The stars:** one person presses on their phone (a white fingertip and two rings: `PRESSES`, `Press`, `.rc-press`), then the star pops on the two OTHER phones (`STARS`, `STAR.after`; "the guy presses ... and it does this for the others"). Seeing the hand really press needs a new picture.
    - **The stars again (the user, 2026-11-10: "don't show stars in People Working From Separate Devices Remain On The Same Page; show three stars in An Action On One Device Is Reflected On All Devices, and make one star on one device then 2 successively"; written, NOT played):** slide 10 has no star and no press, only its words over the picture; slide 11 has three: a press on Adam's phone and its star (`STAR.after`), then, `STAR.then` s later, Maya's, then Ben's `STAR.gap` s after (`B.press`, `B.star1` to `B.star3`). It is what the CEO's "I just wanted second, not on the first slide" meant.
    - **The last scene is bigger** (`LANES`: a card 1.04 times the board's, 347 px wide instead of 264, columns 400 apart, faces 92 px; "you could be bigger on this, you have a lot of space").
    - **The rule he gave for the other videos:** with no tablet (a phone, the training's displays) the words go NEXT TO the display and move up and down with what they are about; with a tablet, and on the big boards (planning, overview, reports), they stay at the bottom. Improved Quality is not changed yet: he had not written his notes.
- **Increased Efficiency's Variation 7, look `remotion-straight`: Variation 6 with the comments pinned on it (the user, 2026-11-11: "read comments in increased effeciency and fix it in a new variation"; written, NOT played or rendered by Claude):** id `v7`, "Variation 7 · From the comments" (`variation-add remotion-straight "…" --video increased-efficiency-v3 --id v7`), the one that plays; Variation 6 is untouched, still in the dropdown, and its four comments are still open on it (a variation has its own comments: they are not marked done). About 1:34.
  - **What it is:** the same plan and the same component as Variation 6 (lib/remotion/efficiencyRedo.mjs, components/remotion/EfficiencyRedo.jsx), made with the layout `'straight'`: `V7` in `build` is every place it differs. Variation 6 (the layout `'storyboard'`) comes out of the same code second for second as before (99.44 s).
  - **Comment 2, at 0:21 beside the missions alone: "another variation where title starts on the middle, and then moves right in this scene where we have missions and then fade out to next title or move vertically".** While the missions are alone (slides 2 to 5) their words are not in the band under them but BESIDE them, at the right: the blue label over the white words, both left-aligned on the thin line (`BESIDE` in lib/remotion/cutCore.mjs, `BesideBand` in components/remotion/CutParts.jsx, `.rc-band.is-beside`; a cut asks for it with `say(…, {beside: {x, y, moveAt}})`). The first title is written in the middle of the empty picture, 0.15 s later it glides to the right in 0.76 s (`moveAt`, `BESIDE_AT`: the sentence's left edge at x 736, the block's middle at y 450) and the missions are posted at its left as it gets there. Each next title comes UP into that place (34 px, fading in, the label alone then the white words written) once the one before has gone up out of it: the vertical move, never two at once. The missions' column is at the left (its middle at x 410: `FLOAT_SHIFT`), in the middle of the picture's height since no words are under it, and the points' closer look is as big as the picture lets the four be (`FLOAT_CAMS7`, 1.82 times; it was 1.96 with the bottom under the band). The band's color is not drawn under them (`shadeAt`). From slide 6 on the tablet is there and the words are in the band as before (the CEO's rule of 2026-11-09: a tablet or a big board, the words at the bottom).
  - **Comment 1, at 0:38 on an execution timer's yellow strip: "use a different color like an orange here".** The strip behind the execution timers of slide 7 is orange (`EXEC_STRIP` #ffa126, light enough for the dark bold figures; `cut.look.execStrip` → `--rc-exec-strip` on `.rc-redo`); the names' strip of slide 6 stays yellow, so the two can be told apart.
  - **Comments 3 and 4, at 0:53 on the tablet and 1:34 on the board without it: "here we should claim 3 missions straight, meaning the avatar should claim the mission in front of him, and only close it when it's a straight line to the right. so first avatar moves right claim first mission the second avatar claims second mission on the second line and so on" / "same here as third comment".** Every move is a straight line to the right (`rowCrew`, `turnsOf`):
    - the team is a column with ONE PERSON IN FRONT OF EACH MISSION of Open, at the height of its middle (`ROW_TEAM`, `rowSeat`; the segment kind `'row'`). FOUR people, not five: a tablet's column has four rows and a fifth would stand under the tablet, over the words. Ben, Leo, Maya, Adam from the top; the three on top work and the fourth is left. On the board without its tablet the column is the other way up, so Adam, Maya and Leo work there and Ben is left;
    - a person goes straight to the mission in front of them (`line` on the `go` segment: no curve) and a mission lands UNDER the ones already in its new column, not at the top, which is what made the diagonals;
    - **the columns close up as on the product, and only the moves that stay straight are played (the user, the same day, having watched the first version, where the rows stayed empty: "after the first one claims the mission, the mission under it should go up, then second person claims order supplies and then next missions goes up and the girl takes safety checks, then on closing inventory check, the missions goes up normal in claim and then only the girl closes the mission so that everything goes to straight line"; written, NOT played).** On the tablet:
      1. Ben (row 1) claims Inventory Check, row 1 to row 1; the missions under it go up as it leaves (Prepare Workspace, Order Supplies, Safety Check on rows 1, 2, 3) and a new mission, Clean The Windows, is posted on row 4;
      2. Leo (row 2) claims Order Supplies, now in front of him, row 2 to row 2; Open goes up again (Prepare Workspace, Safety Check, Clean The Windows) and Refill Napkins is posted;
      3. Maya (row 3) claims Clean The Windows, now in front of her, row 3 to row 3; Open goes up and Take Out The Trash is posted;
      4. Ben closes Inventory Check, row 1 to row 1, and Claimed goes up (`close(who, at, true)`): Order Supplies and Clean The Windows to rows 1 and 2, Leo and Maya sitting on them;
      5. the second title, and ONLY Maya closes: Clean The Windows, row 2 of Claimed to row 2 of Closed, under Inventory Check. Leo does not close: Order Supplies, on row 1, would land on row 3.

      **A mission is posted at EVERY claim and Open ALWAYS goes up (the user, 2026-11-11, with two pictures of the version before: the gap Order Supplies left in Open, Maya at Safety Check; "mission should deploy as soon as the mission claimed, the girl shouldn't claim safety check because safety check should go up and the girl should claim the next mission that should've been deployed after inventory check claim"; written, NOT played).** That version kept Safety Check on its row for Maya and posted three new missions only once the three were taken. Now every `claim` closes Open up and posts the next mission of `BOARD_LOADS` / `LANE_LOADS` on the last row `DEPLOY` s (0.58) after the claimed one starts to go, as the ones under it are still going up; Open always has four. So the third person's mission is the one posted at the first claim, come up two rows.
      One move at a time, `REST` s after the person before has sat, as before; the missions that go up start `FOLLOW` s after the one that leaves, as in Variation 6. No row of a column is ever empty. The second title has one close under it, so it is there about 2 s once written (it goes 0.3 s after its action, as every title). The last scene plays the same turns with its own people and missions (Adam, Maya, Leo; Adam and Leo close);
    - the board is played with rows that can be empty (`play`: a `go` with `row` and `up`); `rowCrew` keeps the rows of Open and Claimed as the turns leave them.
  - **How it is wired:** `CUTS['increased-efficiency-v3'].layouts.straight` (its own `id` `IE-Straight`, so its own retyped words, `edits.cuts['IE-Straight']`: "A Single Device Can Be / Displayed & Shared By A Team" was copied from Variation 6's), the look's `cut: {layout: 'straight'}`, components/remotion/index.js gives `EfficiencyRedo` both layouts and it hands the layout to the plan.
  - **Rendering it:** the videos project's composition `IE-Straight` (src/ie/IERedo.jsx with `layout: 'straight'`, src/ie/cutPlan.js `STRAIGHT_FRAMES`; `npm run render:ie-straight` -> out/increased-efficiency-straight.mp4).
  - **Not done:** the older comment on Variation 4's film ("or to teams on team board", 2026-11-06) is about a scene this film does not have. A label retyped beside the missions opens its text box a little to the left of the label (the box is placed for a label at the left of its sentence).
- **Improved Quality's Variation 4, look `remotion-like-ie`: its Remotion cut TOLD AS INCREASED EFFICIENCY IS (the user, 2026-11-11, having worked Increased Efficiency's Variations 6 and 7 over: "now work on improve quality to be like increased efficiency"; written, NOT played or rendered by Claude):** id `v4`, "Variation 4 · Told as Increased Efficiency is" (`variation-add remotion-like-ie "…" --video improved-quality-v2 --id v4`), the one that plays; Variations 2 and 3 are untouched and come out of the same code second for second (146.34 s). About 2:20.
  - **What it is:** the same cut (lib/remotion/qualityCut.mjs, components/remotion/QualityCut.jsx), the same mission, clips, cursor and yellow outlines, made with the layout `'ie'` (`ie` in `build` is every place it differs).
  - **Its words are its own, rewritten short as Increased Efficiency's are (the user, 2026-11-11: "can you rewrite the whole sentences to be better short and just like increased effeciency"; written, NOT played):** `IE_WORDS` and `IE_TITLE` in lib/remotion/qualityCut.mjs. Each thing is said as a BENEFIT in two or three words (the blue label) and one plain sentence on two lines, each word capitalized, a subject that does something: no "can be", no list. The title is two lines, "Teams Are Guided To Perform / With Quality & Precision". Knowledge at hand · Answers Are Always At Hand / While Teams Work; Clear standards · Instructions Reinforce / Standards In Every Mission; Risk awareness · Alerts Warn Teams / About Risks; Extra resources · Links Open / Outside Resources; Any language · Missions Translate / Instantly; Guided execution · Work Is Guided / Step By Step; Training in context · Micro-Trainings Play / Right Inside The Work; Genuine proof · Photos & Videos Are Taken / Inside The Mission, / Never Stored Or Reused (it was three sentences on six lines); Photo proof · Photos Document / Proper Standards; Video proof · Videos Report / Real Conditions; Quality first · Every Closed Mission / Can Be Rated For Quality; Personal accountability · Each Person Rates / Their Own Work; Crowdsourced quality · Peers Rate / Each Other's Work; Total visibility · Managers See Every Proof / In One Place; Any device · The Same Proof Is On / Any Mobile Device; Documented evidence · Evidence Is Toured / With A Swipe; Web gallery · The Web Shows It All / In Gallery View; Remote oversight · Conditions Are Toured / From Anywhere; Clear ownership · Each Proof Shows / Who Performed; Exact timing · And The Exact / Date & Time; Assured quality · Quality Is Assured By In-Mission / Guidance & Constant Oversight. The film is 2:18 with them. They are NOT the CEO's narration, which Variations 2 and 3 and the board still say; a text retyped in this variation is kept apart from theirs (`CUTS['improved-quality-v2'].layouts.ie`, its own id `IQ-Cut-IE`: `edits.cuts['IQ-Cut-IE']`; `cut-texts` / `cut-text` change the ones of the variation that plays).
  - **The words slide** (`story(words, {slide: true})`): the blue label comes in alone from the left, the white words are then written, the whole goes on to the right; the opening title is typed where it stands, with no yellow line under it.
  - **A title and its action:** the action starts the moment the last word is written (`after`), and words whose action has ended go at most 0.3 s after it (`tail`, `GONE`: after a clip, a swipe, the last tick); words that only show something outlined keep the time they had.
  - **Scene changes:** none opens on its words in the middle any more. The words slide out, the art there is goes in 0.58 s (`TR`, 30% faster than a move), the new art comes in in 0.58 s as its label slides in (`scene`, `changes`, the layout's own `artAt`).
  - **The mission's words are BESIDE it and follow what they are about** (the CEO's rule of 2026-11-09: no tablet, the words next to it, "moving up and down with what they are about"): the big 9:16 mission and its words are one group in the middle (`MISSION_IE`, `WORDS_IE`), the blue label over the white words as in Increased Efficiency's Variation 7 (`BESIDE`, `BesideBand`); "Add Instructions…" is written in the middle of the empty picture, glides to the right, and the mission comes in at its left; each next sentence comes up into place once the one before has gone up. Each one's middle is put, every frame, at the middle of what it is about as the picture shows it (`followOf` in the plan → `BesideBand` measures it, kept 24 px inside the picture): the instructions, the alert, the link, the translate button, the Yes being ticked (the way from the last Yes to the next as the list goes up, so the words stay at the place every Yes lands on), the training's checkpoint, the proofs' checkpoints. Any cut can ask for it: `followOf(c, t)` -> `{a, b, p, within}`.
  - **The tablets, the ratings, the web report and the closing words keep their words in the band**, and that art is drawn `ART_DY` (27) px lower so it has the same room over it as under it (`cut.artDy`, the `.rc-iq-art` layer; `ART_DY` and `WORDS_TOP` are in lib/remotion/cutCore.mjs now, Increased Efficiency's cut takes them from there). The color behind the band's words is never drawn (nothing of this film goes behind them). The missions on a tablet have Increased Efficiency's deeper shadow at rest (`.rc-iq-ie`).
  - **Not brought over:** Increased Efficiency's film has no cursor and no yellow outline (people act, things pop); this one keeps both, since its actions are presses and what it shows is inside scrolling lists. The ratings' words are in the band, not beside the card (the peers' ratings take the card's right).
  - **Rendering it:** the videos project's composition `IQ-Cut-IE` (src/iqcut/IQCut.jsx with `layout: 'ie'`, `CUT_WORDS_IE`, `CUT_FRAMES_IE`; `npm run render:iq-cut-ie` -> out/improved-quality-cut-ie.mp4).
- **Live Oversight's Variation 2, look `remotion`: its Remotion cut, told as the two films before it are (the user, 2026-11-11: "now do a variation in live oversight using the same way we did both previous videos, make sure to use remotion"; written, NOT played or rendered by Claude):** id `v2`, "Variation 2 · Remotion cut" (`variation-add remotion "…" --video live-oversight-v2`), the one that plays on the All videos page; the board's slides and its videos are untouched. About 1:44.
  - **The files:** lib/remotion/oversightCut.mjs (the plan: words, beats, what each page shows by the clock) and components/remotion/OversightCut.jsx (+ `.css`, `.rc-lo-*`); registered in `CUTS['live-oversight-v2']` (id `LO-Cut`: its retyped words are `edits.cuts['LO-Cut']`), `CUT_COMPONENTS` and the look `remotion`'s `boards`.
  - **The art is ONE big board** (the CEO's rules: a big board has its words at the bottom, 2026-11-09, and goes edge to edge, 2026-10-20): the web window's whole 1600 px page across the picture, from its top to the band of the words (`BOARD`, 1600 x 744), never moved or zoomed. It is the web app's own pages as the section's videos draw them: the Overview (components/OverviewScene.jsx, driven by a frame: view, scroll, the mission's details, the viewer, the Name column's menu, History's filter and grouping), the Data Board (DataReport.jsx), the Usage Report (UsageReport.jsx). A click in the top bar brings the new page in over the old one in 0.3 s (`pagesAt`). The viewer's video is played by the cut's clock (`OverviewScene` takes a `Video` now; here `CutVideo`).
  - **Told as the others:** the words slide (blue label alone, white words written, out to the right; the title typed in place), the action starts as the last word is written and the words go 0.3 s after it (`acted`), what is only shown stays 1.1 s (`shown`, several things 0.45 s apart: `each`).
  - **Its words** (`SAYS`: a benefit as the label, one plain sentence on two lines; they are not the narration's, which the board's slides still say): Live rhythm · Feel The Business Rhythm / In Real Time; Aging missions · Open Missions Show / How Long They Have Waited; Work in progress · Claimed Missions Show / What Is Being Done Now; Completed work · Closed Missions Show / What Was Completed; Clear ownership · Every Mission Shows / Who Performed It; Measured execution · Execution Duration Is / Measured Per Mission (Increased Efficiency's own sentence); Full detail · Any Mission Opens / To Its Details; Photo proof · Photos Are Retrieved / In One Click; Video proof · Videos Play / Right On The Board; Collected data · Every Answer Collected / Is There To See; Live dashboards · Collected Data Feeds / Live Dashboards; Instant correction · Anomalies Are Flagged / For Instant Correction; Stored history · Performance History / Is Always Stored; By mission · Find Any Mission's / Past Runs; By person · See The Runs / Of Each Person; By checkpoint · Compare Answers / Checkpoint By Checkpoint; Gallery view · Proofs Line Up / In Gallery View; Evolution over time · Managers Inspect How An Area / Evolves Over Time; Constant visibility · Monitor Trends, Audit Conditions / & Keep Constant Visibility. The title: Remotely Monitor Operations / From Anywhere. There is no closing title card: the last sentence is said over the gallery.
  - **The outlines** are the board's videos' (the CEO, 2026-10-20): the missions in a state as ROWS, from their number to that state's column, with the column's title (open, claimed, closed); who performed and the duration as columns. `BoardMarks` in the component measures them on the table each frame (`rowsRect`, lib/sections/rows.mjs; a column: its title to the bottom of the list, kept over the band); the single things (the three measurements, the report's statements, the flagged answers, the date range) are every cut's `mark`.
  - **The cursor** is every cut's now (`cursorPlan` in lib/remotion/cutCore.mjs: Improved Quality's cursor moved there, its film unchanged frame for frame): it only clicks here (the mission, its photos, the next one, Close, the video, Close, Reports, Overview, History, the Name column's ⋮, its search where "Storage Room Check" is typed, Apply, Group by, Person, Reports, Group by, Checkpoint, Gallery View) and leaves after each scene's last click; it does not point at the outlines.
  - **One mission all the way:** today's Storage Room Check: closed on the board, opened, its photos and video, its measurements, the same measurements in the Data Board with the two flagged, its seven runs in History, by person, its proofs by checkpoint, the storage room day after day in the gallery.
  - **Rendering it:** the videos project's composition `LO-Cut` (src/locut/LOCut.jsx, src/locut/cutPlan.js; `npm run render:lo-cut` -> out/live-oversight-cut.mp4); its pictures and clip are already in that project's public/.
  - **The Video proof scene's clip (the user, 2026-11-12, with a picture of "Videos Play Right On The Board": the video was a thin strip at the top of the viewer; written, NOT played):** `CutVideo` is absolute (it fills its parent) and the viewer's media column takes its size from its children, so the clip collapsed to the 44 px player bar's neighbour. The cut's `Clip` (OversightCut.jsx) now gives it a box of its own, `.rc-lo-clip` (760 x 428, the size the demo's `<video>` has in the viewer: LiveOversightDemo.css `.iq-mv-media video`).

## Dynamic Auditing's and Precision Planning's Remotion cuts, and two rules for every cut (the user, 2026-11-12: "do next ones dynamic auditing and precision planing", "using remotion and same style as increased effeciency"; written, NOT played or rendered by Claude)

Both are Variation 2, look `remotion`, id `v2` "Remotion cut" (`variation-add remotion --video <board>`), the one that plays on the All videos page; the boards' slides and videos are untouched. Told as Live Oversight's and Increased Efficiency's are (sliding titles, the action starts as the last word is written, words go 0.3 s after it, what is only shown stays 1.1 s, the cursor only clicks and leaves after each scene).
  - **Two rules for every cut's words (the user, 2026-11-12):** *never more than two lines of words on top of each other* (a label of two or three words and a sentence of two short lines; rewrite it if it is too long: the narration's four-line closing words are told in two); and *when the words are retyped, the first letter of each word is a capital* by default (`titleCase` in lib/remotion/cutWords.mjs, applied by `setCutText` to the title, the labels and the sentences; the texts of the UI (`mission:`, `schedule:`, `person:`, `board:` keys) are kept as typed). Live Oversight's, Increased Efficiency's and Improved Quality's own words were not rewritten.
  - **Dynamic Auditing** (`DA-Cut`, ~1:50; lib/remotion/auditingCut.mjs + components/remotion/AuditingCut.jsx `.rc-ad-*`; `CUTS['dynamic-auditing-v2']`): ONE thread, the North Building Audit: the tablet (the flat black frame, as Improved Quality's) with four audits posted one by one, the cursor opens the audit (a smaller 9:16 phone's panel in the middle, `PANEL`, the words in the band under it), three Yes, a hazard is filmed; the cards that follow (the corrective mission pops in over the audit, the cursor opens it and plays the evidence, it folds into its closed card with the time and who did it, the follow-up audit, two micro-trainings), the lower training as text and a quiz, the Knowledge Base from the menu, a link, the web report's gallery. The art is the layers `stateAt(t).layers`: a screen a click or a new sentence went to comes in over the one before in 0.4 s. The section's own panels are driven by the clock: `AuditingStage` exports `AuditPanel`, `CorrectivePanel`, `TrainingPanel`, `flowOf`, `AUDITS` and takes `place`, `grow` and `scrollMix` (MissionPanel's `scrollMix`: the window between two scroll places, in parts.jsx); a card that pops fades in over the ones that stay (FlowPart with `center={false}`, the group moved by `FLOW_DX` / `FLOW_DY`). Limit: the hazard's and the evidence's clips are the demo's plain `<video>` with a poster, so they show their picture, they do not play.
  - **Precision Planning** (`PP-Cut`, ~1:25; lib/remotion/planningCut.mjs + components/remotion/PlanningCut.jsx `.rc-pl-*`; `CUTS['precision-planning-v2']`): ONE big page edge to edge (the CEO's rule), the words in the band: the locations, the cursor opens the location (its teams), the workload by hour, the cursor opens the team (its missions, the list scrolls to it by the clock), a mission at set times, one that recurs, the hourly counts of a mission outlined, the cursor opens the second team, both missions, the hours of each. **No schedule box (the user, 2026-11-12, with a picture of the stage's "Restroom Cleaning / Every 3 hours, starting at 9:00 AM" box: "this UI doesn't exist in real software"):** the cut leaves it out (`PlanningStage` `noBox` when `bare`) and presses nothing for it; the slides' board still has it, untouched. `PlanningStage` takes `bare` {w, h} (the whole 1600 px across, no pan) and folds rows by numbers (`unit`, `ops`, `kitchen`; `Reveal` takes 0 to 1). The list is scrolled by `ListScroll` (PlanningCut.jsx), a child drawn before the outlines so they are measured on the scrolled list. **Looked at in the browser on 2026-11-12 (`/cut-stage`, `window.__cut.show(board, seconds)`): Precision Planning and every Dynamic Auditing scene drew as planned; the cursor's motion and the render were not looked at.**
  - **Rendering them:** the videos project's compositions `DA-Cut` (src/dacut/DACut.jsx, cutPlan.js; `npm run render:da-cut`) and `PP-Cut` (src/ppcut/PPCut.jsx, cutPlan.js; `npm run render:pp-cut`).
  - **Requesting Maintenance** (the user, 2026-11-12: "do next request maintenance"; `RM-Cut`; lib/remotion/maintenanceCut.mjs + components/remotion/MaintenanceCut.jsx `.rc-ma-*`; `CUTS['requesting-maintenance-v2']`; `npm run render:rm-cut`; written, NOT looked at or played): told as Dynamic Auditing's. ONE thread, the maintenance request: the cursor presses the board's plus, the On-Demand list comes in (by the clock), Maintenance Request is picked and posted on the board; the cursor opens the request (the panel expands), the issue is typed, Yes, a video; the alert ticket pops to the request's right; it turns orange, then red and an escalation alert pops (snap, the product's rule); the ticket board (the compact one), the cursor opens the ticket and plays the evidence, it is claimed (the responder's avatar) and closed (its execution time and who did it outlined). Only what the real software has (the lesson of the schedule box). `MaintenanceStage` exports `missionsOf`, `ticketsOf`, `RequestPanel`, `TicketPanel`, `flowOf` and the panels take `place` and a typed text so far. Its data is the section's `DEFAULTS['requesting-maintenance']`. The cut shares Dynamic Auditing's constants (`PANEL`, `TABLET`, `FLOW_DX`, ...).
    **Redone from the user's notes on its storyboard row (2026-11-16: "read Requesting Maintenance · Variation 2 storyboard notes, fix the video ... then change the storyboard slides", "obviously use remotion"; the film drawn by the capture and its slides checked as data, NOT looked at or played): NO TABLET anywhere and ONE ticket for the whole story.** (1) "show only the open section without the tablet ... with the on demand + icon and menu opening up from it ... show mission adding to open": the Open section of the team board by itself (the board's own column tab over its missions' cards, `Tab` and `Card` in MaintenanceCut.jsx), the plus beside the tab; the On-Demand list grows out of the plus, the group gliding to stay centered, and the request pops in at the bottom of Open (`OPEN`). (2) the request's panel as it was. (3) "show what caused the ticket to show up without closing mission keep it open as it was": the request's panel stays open and glides to the left, the alert ticket pops at its right with an arrow from the request (`CHAIN`). (4) "keep mission open until 16", "pan to the right ... fade the mission on left while it's going left (it's like we are moving a camera)": the request stays while the ticket turns orange, then red; then the camera pans right (`PAN`, `B.pan`): the request goes off to the left fading, the ticket takes the left place and the escalation alert pops at its right. (5-8) "show only maintenance alert, nothing else, keep for the whole story just one ticket and claim it then goes to next": no ticket board, no other ticket: the SAME ticket (its timer goes on from the aging, red: `ticketSeconds`) glides under Open, the ticket board's three sections being only their tabs (`SECT`; Claude's reading of "goes to next": the next section); the cursor opens it and plays the video, the responder's avatar takes it to Claimed and settles on its own avatar's place (`.is-bare`), it is closed in Closed (gray, its time and who outlined). `stateAt` gives every piece with its place, in stage px; `MotionTablet`, `PopFlow`, `missionsOf`, `ticketsOf`, `flowOf` are no longer used by this cut (Dynamic Auditing and the section's slides still use them). `TicketPanel` takes `s.timer`, `s.tone`. Its row `rm-v2` was captured again from it (31 slides) and the seven notes are on the slides that show those moments now.
    **The same day, from two pictures of the film ("change the yes to be trigger with yes on the right with same color as the ticket border", "make sure to don't change the avatar to the shape it had before and make it go to the center of ticket vertically before going to name place and make it go to the same place as before ... the same way when moving to close"; drawn by the capture, checked as data, NOT looked at):** in the request, "Document issue?" has No at the left and **Yes at the right, and Yes chosen is the TRIGGER: in the alert ticket's border color** (#d03a6f, with a little of its glow: `item.trigger`, `item.flip` of a yes/no checkpoint in components/sections/parts.jsx, `.is-trigger` in sections.css; `s.trigger` of `RequestPanel`, the cut's alone: the section's slides keep Yes, No in blue). The arrow still leaves the request at the middle of its height (Claude left it: it was not asked). **The responder's avatar is ONE avatar to the end** (never changed for the card's own, which only keeps the performer's place, unseen: `.is-bare` always): from its seat, level with the ticket's middle, straight to the ticket's right edge **at the middle of its height**, with the ticket to Claimed, then to the name's place where it sits (38 board units, Increased Efficiency's); **to close it does the same**: out of the name's place to the edge (`B.out`), with the ticket to Closed (`B.close`), back to the name's place (`B.rest`), then the execution time and the avatar are outlined (`P.who` is the avatar itself, `.rc-ma-face`). `face` of `stateAt`: `go`, `spot`, `out`, `rest`.
    **Notes and a recapture:** a moment's id is `<sentence>@<seconds>`, so a film whose timing changed gives its moments new ids and a note written on one is on no frame. The capture says so when it makes a row; `node scripts/storyboard.mjs gone [line] --video all-storyboards` lists them, `note` puts one on the frame that shows that moment now, `forget <id>` drops the old one.
  - **The section films: Requesting Support, Tracking Expirations, Replenishing Inventory, Exception Management, Reporting & AI (the user, 2026-11-16: "based on all videos like requesting maintenance, precision planing, increased effeciency, the style and everything should be done to requesting support till reports & AI ... make it with remotion, and make sure it's as good as the others"; drawn by the capture, their slides checked as data, NOT looked at or played).** Variation 2 (look `remotion`, the one that plays) on each board; each has its row on All storyboards and its composition in the videos project.
    **What they share is ONE place** (as cutCore / CutParts are for every cut): **lib/remotion/sectionCore.mjs** (its header IS the style: no tablet, a board shown as the section concerned; a mission opened is its panel in the middle and stays open while what it raises pops at its right with an arrow; the answer that raises a ticket is the trigger, at the right, in the ticket's color; going on is a camera move; ONE item for the whole story; a claim and a close are one avatar's; sliding words of two lines; `MID`, `CARD`, the speeds, `tg`, `tellers` (say / next / acted / shown / each / read), `sectionLayout`, `chainLayout`, `boardLayout`, `agingOf`, `rideAt`) and **components/remotion/SectionParts.jsx** + `.css` (`.rc-sp-*`: `Layer` (says its name, `data-rc-layer`), `Tab`, `Card`, `Arrow`, `Name`, `Plus`, `DemandMenu`, `Rider`). Requesting Maintenance's film was moved onto them first and comes out the same (its plan's fingerprint and its 245 captured pieces, compared before and after). Change the style there, never in one film.
    | Board | Film | Plan + component | Length | Its story |
    |---|---|---|---|---|
    | requesting-support-v2 | `RS-Cut` | supportCut.mjs, SupportCut.jsx | 73.5 s | the Front Desk's Open section, the plus and the On-Demand list, the Clean Room request; its panel (text, video); it stays open as the request is posted to Housekeeping at its right; it ages, the camera pans to the escalation alert; the same card under Housekeeping's three tabs, claimed and closed by Carla's avatar; the QR card, the sign and the package, the phone that scans and its form, the live Overview edge to edge |
    | tracking-expirations-v2 | `TE-Cut` | expirationsCut.mjs, ExpirationsCut.jsx | 41.2 s | Food Freshness's Open section alone, five items posted one after the other; each timer outlined; Product E's timer runs fast to orange and it rises to second place, then to red and to the top (orange from 5 h, red from 8 h: the film's own thresholds); the section goes left and the Item Expired ticket pops level with it |
    | replenishing-inventory-v2 | `RI-Cut` | inventoryCut.mjs, InventoryCut.jsx | 57.8 s | the Stockroom's Open section, the Inventory Check posted by itself; its panel, the three counts pressed in, Item-C below par (the trigger); it stays open as Replenish Item-C pops at its right; it ages, the pan, the escalation; the replenishment's panel (the count, the photo); the Business Proofs on the tablet (the one scene with a device: the sentence is about it); the web gallery edge to edge |
    | exception-management-v2 | `EM-Cut` | exceptionsCut.mjs, ExceptionsCut.jsx | 46 s | the manager's section (the Operations ticket board's Open tab, its name over it) counting the tickets; six causes at the left, each raising one alert at the right under the tab: a temperature entered (panel), an audit's Yes (panel), a delay, a rushed execution, poor ratings (cards, the telling part outlined), a survey's Yes (panel); then the six tickets together in a grid |
    | reporting-ai-v2 | `RA-Cut` | reportingCut.mjs, ReportingCut.jsx | 48.3 s | ONE web page edge to edge, as Precision Planning's: the cursor opens the first unit, team, person and mission, the rows coming in one after the other and each level outlined once open; the data entered outlined, the photo opened and closed, the video played |
    **Replenishing Inventory's proofs are its own photos (the user, 2026-11-16: "for replishement buisness proof/gallery view, it should show replishement photos", "use chatgpt in chrome", "for multiple photos"; the photos looked at as a montage, the row captured and checked as data, the film NOT played):** lib/replenishProofs.mjs holds the twelve photos' names and what each shows (`REPLENISH_PHOTOS`: restocked cartons, a stockroom aisle, napkins, cups, takeout boxes, a cooler, drinks, milk and juice, dry goods, cans, cleaning supplies), the four closed replenishments of Business Proofs (`REPLENISH_PROOFS`, the shape of lib/businessProofs.mjs; `BusinessProofs` takes `proofs`) and the web gallery's three photo checkpoints with a run a photo (`replenishTree()`, the shape of `reportTree('Checkpoint')`); `REPLENISH_READY` switches the film to them. The other films keep lib/businessProofs.mjs. **How the photos were made (the way to make MANY photos fast):** ChatGPT in the user's Chrome was asked for a landscape 3:2 "contact sheet of SIX separate square photographs, 3 columns by 2 rows, thin straight white lines between them, no text", twice (one chat, "Create contact sheet"); each sheet was shown whole in the page by a fixed black overlay (`height:100vh`), the pointer moved off it, the page captured at full size (`save_to_disk`, no `scale`), and the capture cut at its white lines into six squares saved 512 px (a script in that session's scratch folder, PIL): public/demo-quality/proofs/replenish-01.jpg to -12.jpg, copied to D:\Documents\Saas\videos\public\demo-quality\proofs. Tiles of about 365 px are enough for the 132 to 170 px squares these views show; a photo shown bigger than that needs its own generation.
    Their words are their own (a label, a sentence of two short lines: `SAYS` in each plan), not the narration's, which the boards' slides still say; retyped on All videos as every cut's (`edits.cuts['<id>']`). Each section's stage file got exports and optional props for its film (`s.place`, `s.trigger`, `s.timer`, `s.scrollMix`; ReportingStage `bare`, `open`, `Video`): with none of them it draws what it drew, so the slides are as they were. Made in parallel by five forks of one session on the shared parts, then registered, captured and checked by the parent (`plancheck.mjs` / `fingerprint.mjs` in that session's scratch folder are worth writing again for the next ones: a plan's words rule, its beats, no NaN anywhere in `stateAt`; a hash of a plan over time to tell a refactor left a film as it was). A card that moves over others needs `moving` (z 10: each card's own layer is z 9). A name over a card or a section is `Name` (white; the flows' purple label was made for a light plate).
  - **The motion Increased Efficiency's missions have, in these three (the user, 2026-11-12, with a picture of Requesting Maintenance's cut: "the motion of popping timers, missions popping in and moving is not there it's like motion is only in title ... fix these three"; written, NOT looked at or played):** components/remotion/MotionBoard.jsx (+ `.css`, `.rc-mt-*`). `MotionTablet` draws the product's board at the state it goes to and, while it goes (`p` < 1), the board it comes from unseen: each card is moved from where it was to where it is, one move (0.76 s, Easy Ease 70%), over the others with the lifted shadow; a card only in `to` POPS (0.34 s, 0.86 to 1, the pop curve, faded; `pops` {mission id: 0 to 1}); the timers run (`elapsed`). `PopFlow` draws the cards of a flow: the ones that stay, each new card popping at its own place, its arrow after it, a timer's pill popping once as its color goes (`--rc-pop`). Dynamic Auditing: the four audits pop in one after the other, the cards that follow pop. Requesting Maintenance: the request pops in at the top of Open and the missions under it glide down, the ticket glides to Claimed and to Closed, the alert and the escalation pop, the ticket's pill pops at orange and at red (`pillPop`). Precision Planning: as a location or a team opens its rows come in one after the other and the count in each hour pops (`RowPop`, PlanningCut.jsx). Limits: the tablet's tab counts change at once.
  - **Timers run, new missions come at the bottom, the responder (the user, 2026-11-12: "new missions always comes from the bottom, timers should alway be running", "in Slow Responses Turn Red ... the timer should go up and pop the timer and change color green -> orange -> red", "show an avatar on the left and takes the second ticket (it should be called maintenance ... and it should be the one the cursor clicks)"; written, NOT looked at or played):** the section's missions have a FIXED time (`ageSeconds`, `executionSeconds`) so the board showed fixed timers; `running` (MotionBoard.jsx) turns them into counts on the board's `elapsed` (a mission posted in the film starts at 00:00:00 there, a claimed one's execution timer where it is claimed, a closed one stops: `runs` of the plan), `tickChip` / `PopFlow` `since` do it for the cards of a flow (a gray card stays frozen). A new request or ticket comes at the BOTTOM of Open (`bottom` of `missionsOf` / `ticketsOf`; the ticket is the SECOND of Open and it is the one the cursor opens). "Slow Responses Turn Red": the alert ticket's timer goes up at 900 s a second from 00:00:20 (`AGING_RATE`), green, orange at 00:30:00, red at 01:00:00, the pill pops at each color (`pillPop`), then the escalation alert pops. "Who responds": the responder's avatar (Carla) pops at the left of the tablet, goes to the ticket, goes with it to Claimed and settles where its performer is (`Responder`, MaintenanceCut.jsx; `ticketsOf` `bare`: claimed with no avatar yet); the cursor-opened ticket of "The Video Goes With The Ticket" is the same card. Dynamic Auditing's audits and cards run too.

## Increased Efficiency after the CEO's review of 2026-10-28 (the user, 2026-10-29: "everything is allowed just do everything in notepad")

Notes: `docs/meetings/2026-10-28-ceo-review.md`. Captured again (`node scripts/capture-sections.mjs --section increased-efficiency`), looked at by exporting the videos
(`scripts/storyboard-export.mjs`) and with `scripts/storyboard-qa.mjs marks`; the library tests pass (383). **The AI picture of "One shared tablet" is not done** (the user will send it).
- **The missions pop** by their shadow alone: every mission of every slide and video has one deep shadow and no stroke round it (the user, 2026-10-30: "add more shadows behind all missions", "remove that gray border stroke u added to missions, keep only shadows"; `.sb-stage .chip` in `components/Storyboard.css`, over each place's own rule; an alert ticket keeps its red border and glow; dark on the black plate the shadow cannot be seen; on a phone the card's wrapper clips it unless let out: `.es-phone-mission`, `.sec-co-slot`, the rule after it).
- **Schedules, points and urgency** (`zoomed` in the spec; see "The tablet stays when the video zooms in to the missions"): the tablet zoomed in on its Open column. Two missions, the schedules beside them ("Daily · 8:00 AM"; "Mon · 10:00 AM" and
  "Thu · 10:00 AM" one over the other: `Over` in `components/sections/EfficiencyStage.jsx`), the points on two of them only, then a third; the timers run 10 seconds a second (`profile.tick`), the middle one turns orange and rises, the bottom one turns
  orange, goes second, turns red and goes to the top, and "Critical Work Is Automatically Prioritized" is written then. Only two missions have points (`POINTS`); there is no closed mission on the board before the two people close theirs.
- **One shared tablet**: the tablet again (red, orange, green, green, points on two), the team in a row of avatars, three since 2026-11-02 (100 px in the video, 8 px apart, no names; first 148 px, then "make them smaller") at the bottom right of the tablet, over its lower edge, where the user drew a red rectangle on a picture of the video (its right end at x 1143, centered on y 808 of the 1600 x 900 picture; the user, 2026-10-30: "put it where the red rectangle I draw"), popping one after the other, the first at the right end (`faces` 1 to 4). `Team` in `EfficiencyStage.jsx` is part of the TABLET's own layer (`front` of `TabletPart`, `.sec-team`, over the tablet's whole frame, in its own px: `TEAM_AT`), not a layer of its own: as one, it went behind the tablet of the slide that came in while the slide before faded out (the user: "sometimes they render behind the tablet"). The video fits the tablet to 1220 x 851 (`tabletFit`) and the avatars with it: 100 px in the video. A claimed mission has its person's avatar, a closed mission the name, one sentence "Each Person Uses A Unique Code / To
  Claim A Mission" (the chapters `code` and `claim` are one: `claim`), two people claim and then close two missions, fast, **with no cursor and no yellow highlight** (the user, 2026-10-30: "remove the cursor, when claiming move the avatar to the right position of the mission, the personal code it should look like what I sent, no yellow highlight, make the animation smooth as heck, the code dot should be one by one show up in a smooth fast animation"): the person's own avatar of the team flies to the mission's right edge (the same element, `badge` 2, `who`, `target`: `Team` measures the mission), the code panel is by it (right of the card, under the avatar), the six dots come in one by one and the mission moves (`turn` in the spec; `sig`, `ord`). **Claimed, the avatar does not go back** (the user, 2026-10-30: "they should get small and into the mission names position"): it gets small and sits on the card where the performer is and goes with the card (the card has no performer of its own then); to close, it goes to the mission's right edge again; **closed, it goes back to its place at the bottom right of the tablet and the card has the name** (so do the big closed missions of "What it shows"). The same element all the way (`seat` in `Team`, measured with the 1.03 the boards give the tablet's screen, `SCREEN`, since the avatars are not in the screen); while Maya's code is open its panel is over Adam's card, so his avatar fades with it (`covered`: the avatars are over the whole tablet, the panel only over its screen). And
  the conclusion "There Is No Need To Provide / Each Person With Their Own Device" on the same screen (`device`).
- **What it shows**: the tablet zoomed in on its Closed column (`zoom` 2; see "The tablet stays when the video zooms in to the missions"), the two missions the people closed lit, their execution timers outlined together, then who did them, together (`marksTogether`); then the tablet with three people and four missions: one at a time they claim and close one (see "From the missions to the tablet, no fade"),
  and who took each is outlined together; "Efficiency Increases…" is written on the same screen (`conclusion` has `closing: true`, not a title card: `lib/sections/sections.test.mjs` accepts either).
- **No hand on what is only shown** (`handless: true` in the chunks' profile): `pointMarks(list, handless)` in `components/storyboardPlayerDom.js` writes the words, then every new outline of the slide together, popped. The hand is only
  for a click, a drag or a swipe (the claim and the close).
- **Faster timers** (`profile.tick = {scenes, rate}`, `tickWindows` in the same file): in those scenes the timers that run count `rate` seconds a second; a card on its own says its column in `data-sec-tick` (`FlowPart`, `mission.tick`).
- **All outlines at once**: a chapter's `marksTogether: true` makes one frame with all its outlines (`counts` in `lib/sections/captureCore.mjs`).
- **Faster pace** (`FAST.profile`: `tempo` 0.6, `natural` 0.3, `rest` 0.2, as Live Oversight's full board): the board video is 11 s (was 25), the tablet 20 s (was 36), What it shows 15 s (was 34).
- **Not tested by eye:** the stitched "All videos" video (the page loads and plays, the joins are cross-fades); the exporter's picture is cut at the right of the words (the board itself is right) and its plate is black (the rule `blackPlate`:
  bare software has a black plate); `storyboard-qa marks` still says "covered" in 3 of 60 samples of What it shows at scene changes.

- **From the missions to the tablet, no fade (the user, 2026-10-30: "those missions shouldn't transition to the tablet by fading out, the tablet should show up with no missions and those exact missions should go to tablet"):** written, captured, **not played yet**. **Since 2026-11-02 the tablet never leaves, so both landings are gone: the tablet zooms out instead (see "The tablet stays when the video zooms in to the missions"). `landCards` in the player and `FlowPart`'s `free` are still there, unused; `view: 'landing'` and `land` are gone. What follows is how they worked; `joins` is as it says.** The scene `priority` (the last of "Schedules, points and urgency") goes on after its words with two steps (`end`, pace `LANDING_PACE`). 1. "the tablet comes, empty": the schedules fade and the empty tablet comes in behind the three cards, which do not move (`view: 'landing'` in `EfficiencyStage.jsx`: the tablet and the cards together; `FlowPart`'s `free`, `data-sec-free`: the video does not fit the cards with the tablet); 0.5 s. 2. "the missions go on the tablet": `landCards` in `components/storyboardPlayerDom.js`: a copy of the cards' layer stays over the new slide and each card glides, getting smaller, to the card of its name on the board, the top one first, measured on the screen, so it is right wherever the video has put the tablet; the board's own cards wait hidden and are exactly under the copy when the move ends (1.05 s). The fourth mission of the board (the CEO's "two greens, orange, and red") fades in as they land. The plate goes from black to gray smoothly in that move (a copy of the new plate fades in under the words' side; it snapped at the end of the move before, in every video that goes from bare cards to a tablet). The landing ends on the very tablet "One shared tablet" opens on (`TABLET_AGAIN` in the spec), and that video `joins` the one before: **`joins`** (a chunk's profile; not in the detailed twins) = no opening (its software does not come in again), the pen waits 0.35 s for the old words to go (`JOIN_PEN`), and on the All videos page its timers go on from where they ended in the part before (`timersEnd`, `carryTimers` of the player's `api`, set by `Stitched`), so a mission's timer does not jump between the two parts. On the board that video, played alone, opens at once on the tablet. The page's 0.45 s cross of the two parts stays: only the words differ between its two pictures.
  **From the closed missions to the three people's board** (the user, 2026-10-30, then 2026-11-02: the tablet stays): `performers` ends by zooming out (`marks: false`: the outlines go; `lit` 2: the two closed cards stay over the shade as it goes), with no avatars (the user: "the avatars shouldn't be there yet"). The board after them is `NEXT_BOARD` (`more` in the stage): Order Supplies over Safety Check in Closed, as the tablet already has them (`NEXT_ROW`), so they do not change places, and four missions in Open (the CEO's "four missions, three people"): Inventory Check, Restock Front Desk, Clean Break Room, Prepare Workspace, all green, the two new ones fading in. The three people pop one by one as the end of `performers`, under its words, BEFORE "Teams Are Constantly Guided" is written (the user: "before this show the avatars"). **Then the row is a queue** (the user, 2026-10-30: "show the avatars taking actions by claiming a mission then close it, and so on for all avatars, and it's like when an avatars leaves, the others take its place and when it come back, it goes to right and pushes the others on the left, and the one on the far left goes and claim the mission and so on"; `takes` in the spec, `row` and `placeOf` in the stage): the one on the far left flies to the right of the top mission of Open, grabs it and carries it to Claimed, staying at the card's right edge all the way (the user, 2026-10-30: "he should move it and move with it to the right before going to the name position, like the avatar is grabbing the mission"; `grabs` in the spec, 0.9 s on After Effects' curve; the same slide's clock moves both, and `near` in `Team` counts the screen's 1.03, so the avatar does not drift on the card), goes to the name's place on it, then goes straight back to the right end of the row, with no second trip to the mission, as it moves to Closed, on top of the column (the user, 2026-10-30: "then it should go to dock bottom right without going to the right of the mission"); then the next one on the far left. **The name comes in by the clock** (the same day: "just fade in the name, bold a bit then unbold, the weight of the text should be smooth bolding, not harsh transitioning"; `names` of a video's profile, `NAME_IN` in the spec, `namesAt` in `components/storyboardPlayerDom.js`, only in "What it shows" and its twins): a slide with a name the slide before does not have fades it in from 0.2 s after the slide starts, over 0.3 s, as the avatar leaves; then a text stroke (`stroke`, so the letters do not move and the weight goes smoothly, which a font's own weights do not) grows over 0.3 s and goes over 0.4 s. **The timers count an hour in this scene** (the same day: "the timers should be faster in this scene mimiquing an hour passed and a lot of work has been done"; `HOUR_PASSES` in the spec: 200 seconds a second over its 25 or so seconds, about 1 h 20 min, after "make it faster a bit more"; `tick` of the profile). In "To Claim A Mission", with the personal code, a claim is the same grab, from where the avatar stands by its code panel; a close there is as it was, by its code panel. Ben takes Inventory Check, Maya Restock Front Desk, Adam Clean Break Room; Prepare Workspace stays in Open and the row ends as it began. The others close up half a place when one leaves and are pushed the other half when it comes back (`ROW.closeUp`: 1 has them take the whole place at once, and nothing left to push). No personal code here: it is 12 slides as it is, about 7 s (`QUEUE`, see "An avatar of the queue stops only on the mission" just below); the code is in the claim and the close scenes. The three names in Closed are outlined together at the end, as who took each was before.

  **An avatar of the queue stops only on the mission** (the user, 2026-11-03: "the motion of the action is weird"; then, having watched a version with no stop at all, not even on the mission, "no I don't like it, revert back to what we had just make it smoother"; "faster but when moving, not how much the avatar settles"; then, on the picture of an avatar at the name's place on a claimed mission: "the avatars shouldn't stop unless it's in the mission like actually doing the task, otherwise move"; written, NOT tested yet). From the row to the mission, with it to Claimed and to the name's place is one move with no stop; the avatar stops there `ON_MISSION` seconds (0.4), doing the task; then it goes back to the row as the mission moves to Closed, and the next person leaves as it lands.

  A slide is a move and a hold, so anything that goes through several slides stops at each one, and with no hold the next slide would be drawn in the middle of the motion, a stutter at every join. So the avatars are not moved by the slides. `faces` of the video's profile (`QUEUE_FACES` in `lib/sections/increased-efficiency.mjs`, `facePlan` in `components/storyboardPlayerDom.js`) makes each change of an avatar between two slides a leg of its own, in seconds of the video and on a curve of its own; `legsAt` (`lib/storyboardPlayer.mjs`) adds the legs up; `facesAt` draws the result in every picture of those slides, moves and holds alike; `prepare` leaves the avatars out of the slides' animations. So an avatar stops where its legs say and not where a slide does, once they are over it is exactly where the slide has it, and the next slide is got ready in a hold as usual (`prepareAhead`, which no longer makes the animations of a slide with no move).

  In seconds from the moment the avatar leaves the row, at the numbers `paced` multiplies (`QUEUE_PACE`, 1.12: "make it a tiny bit slower"; the one number for how fast it all moves, the stop on the mission is not in it), about 2.35 s a person: it reaches the mission at 0.55, the mission starts to go at 0.39, just before, and lands at 0.99, the avatar on its edge (the slide's `influence` and `out` are the leg's `curve`: keep them the same); the avatar slides to the name's place from 0.75 to 1.20, as the mission lands, and stops there 0.4 s; it is back in the row 0.6 later with the mission in Closed, and the next person has left just before. The curves are light, with no slow start; only the two that land have the video's own end (`LAND`: 70%, the second influence of `easyEase`, `out` of a `slides` entry). `QUEUE` has what each slide lasts: `goes to the mission` and `: claimed` have no move, they only change under the avatar; `natural` and `rest` at 0 let a slide be as short as its `hold`. After a move a slide needs about 0.08 s for the next one to be got ready. The name is a little quicker, to fit in its slide (`NAME_IN`). The numbers were picked by working out the avatar's speed: about 1150 px/s on the way to the mission and about 500 to 600 after it, tablet px, with short dips at the two turns. Nothing is recaptured for this.

  **The claim and the close move the same way** (the user, 2026-11-03: "fix the movement in "Each Person Uses A Unique Code To Claim And To Close Missions"", make it match the queue; written, NOT tested yet). `CODE_QUEUE` and `CODE_FACES` are `QUEUE` and `QUEUE_FACES` with one step changed, in "One shared tablet" and its twins: the same steps at the same pace, the same stop on the name's place, the next person leaving as the one before lands. The one more stop is at the mission's edge, to type: the avatar lands there (`LAND`) as the code panel comes in, so `goes to the mission` has a move here (the panel fades in by the slide), and it stays for the dots, whose beat is their own (`CODE_PACE`). From there the carry and the way to the name go on as in the queue; a close goes from the name's place to the mission's edge, types, and goes back to the row as the mission moves to Closed. `types the code` is in `CODE_FACES` with nothing to move, so the avatars are drawn on it too. An avatar under a code panel still fades by the slide (`covered` in the stage): `notPlaced` takes only the place and the size out of the slide's animations.

  **The team at the left of the tablet, and back with a fade (the user, 2026-11-03, with a green rectangle drawn on a picture of the video: "put these avatars to the left side of tablet, and when closing a mission, just fade in in left side don't go back with an animation"; captured, NOT played by Claude):** the three avatars are a column over the tablet's left edge, no longer a row at its bottom right: 100 px in the video, 8 px apart, 6 px from the picture's left edge (over the frame, which starts at x 44, and the screen's edge; the cards of Open start at x 92), the column ending at y 821, just inside the screen's bottom (`TEAM_AT` in `components/sections/EfficiencyStage.jsx`, `y` is the top of place 0, places 1 to 3 are used; `left` is the same for all, `top` goes by `placeOf`). Everywhere the team is: the team board, the shared tablet, the claim and the close, What it shows. The row's order is the column's from the top: the first person (Adam) is at the bottom and pops first, the one who goes first in the queue (Ben) is at the top.
  - **A close is a fade, not a trip back:** as the mission goes to Closed, the avatar fades out where it is (on the card, at the name's place, in the queue; by the code panel in the claim and the close) and fades in at the bottom of the column. `BACK` in the spec, the `': closed'` entry of `QUEUE_FACES` and `CODE_FACES`: `fade` [out, in] (0.22 and 0.45 s) in place of `seconds`; in the queue it starts 0.11 s before the mission moves (`at`), so the avatar is all but gone before the card leaves it, at the end of the stop on the mission; in the claim and the close at the start of the slide, with the code panel. The player (`facePlan`): a leg with `fade` gets a `cut`, the second at which its whole change comes at once (`legsAt`), and `legsFade` (both in `lib/storyboardPlayer.mjs`) gives how much is seen around it; `facesAt` draws the opacity only while it fades and gives the slide's own back after (`faceSeen`), and `prepare` gives it back before a move is got ready (`facesOwn`), or a move prepared in the middle of a fade would fade it again by the slide.
  - **The others close up a whole place** when one leaves (`ROW.closeUp` 1; `placeOf` had `1 - closeUp`, which gave the same half place at 0.5 and none at 1), so the bottom place is free for the one who comes back and nothing is pushed. The queue still ends as it began.
  - The ids of the slides did not change (no step added), so the board's edits stay on them. The frames before the capture are not in git (`public/storyboard/increased-efficiency-v3.json` is untracked).
- **Two options of a video's profile for this (`lib/storyboardVideos.mjs` PROFILES / a chunk's `profile`; `components/storyboardPlayerDom.js`):** `slides: {<words of a slide's id or label>: {move, hold, influence}}` gives a slide its own time (seconds to
  come in, seconds in all: the frame's label is "End of the chapter: <the end step's name>", its id `<chapter>/<step>`, so `'urgency/'` is every slide of a chapter; `influence`: the move goes by After Effects' Easy Ease at that influence on both sides, `easyEase` in `lib/storyboardPlayer.mjs`), and `dots: {lead, each, fade, tail}`: a slide whose code (`data-sec-dots="n"` on the row of boxes) has more dots than the slide before draws the
  new `.sec-dot`s by the clock, one every `each` seconds, each fading and growing over `fade` (`dotsAt`, like `staggerAt`); the move into that slide is 0.03 s, so the engine's own morph does not fade them in together, and the slide stays until the
  last one is in. Increased Efficiency's "One shared tablet" uses both (`CODE_PACE`): the avatar flies at the video's one speed, the dots take 0.05 s each.
- **The missions changing places, slowly (the user, 2026-10-30: "the missions just move super fast, it should be slow, but on a curve animation ... like in after effects where u have 70% left and right, so it's slow faster a bit then slow"; written, NOT tested yet):**
  a slide with no time of its own has `natural * 0.55`, 0.17 s at the pace of `FAST`. Every slide of "Timer Colors" (`MISSIONS_PACE`: the third mission coming in, the three rises) takes 1.3 s on Easy Ease 70%, then 0.45 s still (first 1.5 s; the user, 2026-10-30: "make it faster like a tiny bit"). A card on its own glides whole (`data-sec-chip` in `MOVE_KEYS`), so its schedule goes with it, and one that rises passes over the one going down (`glideFrom`); `flip` does not pair the inside of two cards that only changed places, or a schedule stayed behind fading.
- **The schedules leave at the points (the user, 2026-10-30: "when we reach reward points slowely fade out the schedule and center the missions, start centered then show schedule push them to the left, then center again when fade out"; the pushing and the centering were for the cards on black, and went with them on 2026-11-02: the cards keep their place in the tablet's column):**
  at "Reward Points" (`points/words` in `MOVES`) the schedules fade out, at the video's one speed. There are no schedules from there on (`sched: 0` in `points`, `urgency`, `priority`). The schedules stay 0.7 s once they are in (`schedule/end`). `FlowPart` does not count a `.sec-after` that is hidden.
- **The tablet stays when the video zooms in to the missions (the user, 2026-11-02, over the CEO's "you don't have a tablet in that" of 2026-10-28: "when we zoom in here to missions, u should keep tablet, and just zoom in to tablet and cut right side"; the sentence ended there, read as "for the words"; captured 2026-11-02, NOT played yet):**
  from "Schedules, points and urgency" on, no cards on black: the words are written over the board the video before ends on, the tablet zooms in on its Open column, the gray side cuts it, and it stays there until it zooms out to the board "One shared tablet" opens on. The cards are the tablet's own, so the rises and the pull happen on the board.
  - **The zoom** (`zoom` in the state, `ZOOM` in `components/sections/EfficiencyStage.jsx`, `zoom` of `TabletPart`): the tablet's `transform`, not the player's. 1.45 times the video's fitted tablet: its frame's top left corner 16 px from the picture's edges, Open and Claimed in the picture, a little of Closed under the gray side, the third card ending 40 px over the bottom. `left` and `top` stay as they are, so the video glides it by where it is (`morph`, `glideSpan`), a straight camera move. It goes past the picture, so `tabletFit` leaves it alone and the gray side goes to `PANEL_EDGE` (`narrowPanel`).
  - **The cut** (`data-sec-cut` on the tablet, `cut` in `extract`, `layersOf` in `lib/sections/captureCore.mjs`): on a zoomed slide the Panel layer comes after the art, so it is over it (`fitArt` then leaves it alone; a layer's place alone does not stack it: `applyEdits` stacks by order only on a slide with an `order` edit, and `.adx-tablet` has a z-index and the panel none, so `[data-sec-cut] ~ [data-sb-root="panel"]` in `components/sections/sections.css` gives the panel the tablet's z-index, and being after it the panel is over it; before that rule the tablet went over the gray side whenever a slide held and only a move raised the panel: the user, 2026-11-02, "sometimes it goes above the right side gray area"). The fitted tablet is seen to end at x 1172, exactly where the gray side of the zoom starts, so in the move the panel over the software stands still there and cuts it from the first moment; the one under the software glides to its place, for what is seen over and under the tablet (`prepare`, the panel branch; a zoom out has a copy of the panel over the new tablet).
  - **The words in those moves:** the old slide is under the new one, so under a panel that is over the software in it, and its words would go at once. They go on in a copy over that panel (`overPanel` in `prepare`), whether they stay or change.
  - **First slide** (`fromBefore` of a chapter, `schedule/before`, label "As the scene before ends"): the picture the chapter before ends on. A `/start` slide is dropped from a video's opening and from before its words, so this is what the video opens on; the rule "the right side is never empty" brings the words onto it, so the pen writes on the whole board and the zoom is the move of `schedule/words` (`/words` in `MOVES`, the video's one speed). The video `joins` the one before (no opening, the timers go on, its pen waits for the old words).
  - **Two, one, three missions, the rest dimmed (the user, 2026-11-02: "do not remove other missions, just dim everything when we want to show one mission etc"; the first go hid the others)** (`cards`, `one`, `litOf`): all four stay on the board, nothing is laid out again and the column says "Open - 4". Everything but the cards shown is under a shade: `.sec-shade`, `DIM` 0.5, drawn by `shade` of `TabletPart` through `demoBoard` of `InteractiveMissionBoard`. It has to be INSIDE `.mi-tablet-board`: that is a stacking context of its own (`container-type`), so the board's `.mi-demo-shade`, outside it, would dim the cards too. The cards shown have z-index 4 over the shade's 3 (`Over`), a card that rises 5 for its move (`glideFrom`), the schedules are over all of it (`.sec-over`). The shade's opacity morphs with the zoom. The zoom out has `lit`: the cards shown stay over the shade as it fades, else they would dim for a moment. The schedules are in `Over`, placed by measuring beside their card (`data-for`).
  - **Outlines:** `Over` puts the 1.03 the boards give the screen on it while zoomed in, so what the capture measures is what is seen: 3% of a zoomed tablet is a dozen px. `chip-points` is a target of `TabletPart` now (`card-<id>-points`).
  - `glideFrom`'s pull and `zIndex` take a board's card too (`data-mission-id`), not only a card on its own: a board's card that rises passes over the others in every video.
  - **The two closed missions the same way (the user, 2026-11-02: "zoom in on tablet same way on missions in 0:55 to 1 minute for those two completed missions"; captured, NOT played yet):** `execution` and `performers` are `zoomed({zoom: 2})`: `ZOOM[2]` has the same size and height as `ZOOM[1]`, on the Closed column. That is the tablet's last column, so the frame's right edge stays where the fitted tablet has it, at the gray side (x 1172): the tablet grows from that edge and nothing runs under the panel, which is still stacked after the art (`data-sec-cut`), so `fitArt` leaves it alone. The Open column is a sliver at the left of the picture, dimmed. `litOf` gives `sig` and `ord`; `lit` is 2 on the zoom out. The chapter is `fromBefore` and the video `joins` the one before, as "Schedules, points and urgency" does. `view: 'closed'`, `view: 'landing'` and the stage's `Cards` are gone: no scene has cards on black any more.
  - `FlowPart`'s `middle` is gone (521 for all).
- **One speed for the whole video (the user, 2026-10-30: "show the missions when saying work in work missions on the right, so show them not as fast, show them with a good animation like the animations speed of the scene timer color create a sense of urgency, please use that animation speed as a reference for all animations in this video"; written, NOT tested yet):**
  `STEADY` (0.76 s on Easy Ease 70%, then 0.26 s still) in `lib/sections/increased-efficiency.mjs` is the one place to change it, `FASTER` the one number for the pace of the whole video. `MOVES` is the video's `slides` table: every step a scene goes on with (`End of the chapter`, the slides' label), every slide a scene's words come on (`/words`), the yellow outlines (a `slides` entry's `fade`: the seconds they take to come in). It replaces the separate paces of the landing, the claim and the queue (the queue has its own again since 2026-11-03: `QUEUE`); the detailed twins get it too (`slides` is not in `PACE`). `HOUR_PASSES` still counts over an hour across the scene: `FASTER` shortens it, so it raises the timers' rate too.
  **The missions of the phones came in with the words** (a `slides` entry's `pen`, seconds after the slide starts): the slide before ("individuals/words") is played with no words and goes on as soon as it is in, so the phones and the gray side come in first, and the pen touches 0.05 s into the first missions' move (its bubble is there from the start of the move: `there`, not `pen-in`, which waits for old words to go). Not in a detailed video: its steps are written on those slides. **No video uses `pen` now:** the user's comment of 2026-10-30 put the words first (see "The comments on Increased Efficiency's videos"); the option is still there.
- **Every move, scale and fade at that one speed, faster (the user, 2026-10-30: "make the animations of movements/scale/opacity on all animations same speed, and make all of them 30% faster", then "make it faster more, especially showing avatars should one after one very fast"; written, NOT tested yet):**
  the times are divided by `FASTER`, 1.7, 30% faster twice (first 1.3), so 1.3 s is now 0.76 s (`quick` in the spec: the numbers in the spec are the times as they were). Holds and stills go down with it. Before this only the slides of `MOVES` had the speed: seven scenes' words came on 0.17 to 0.5 s moves, the title and the software a part opens on took 0.8 s, a name 0.5 s, two parts crossed in 0.45 s. Now:
  - **Every slide with words** (`/words` in `MOVES`), also where only the words change (`priority`, `claim`, `close`, `device`, `performers`, `initiative`, `conclusion`): the old words fade at this speed, the pen touches as they go (0.43 s). `beat: false` in a `slides` entry takes a scene's beat away: `device` and `conclusion` are "plain" scenes, whose pen waits for a highlight they do not have after the move, which would leave the right side empty for a while. `intro/words` keeps its own hold, the title's 0.76 s in plus 1 s to read.
  - **The title and the software a part opens on** (`profile.titleIn`, seconds; else `TITLE.in`), and what comes in with a slide on After Effects' curve goes by that curve too (`onCurve` in `fadesAt`: a title, a part's software, an outline).
  - **A name on a card** (`NAME_IN`): the fade is `STEADY.move`, and `swell` (seconds after it starts, else once it has faded in) has it swell as it comes, so the bold has its 0.29 s up and down and the slide is no longer than the others.
  - **The cross between two parts on the All videos page** (`cross` of the spec, `crossOf` in `lib/storyboardAllVideos.mjs`; every other board keeps 0.45 s and CSS `ease`). `profile.firstPen`: the pen of a part's first slide waits this long, 70% into the cross, by when the old words are all but gone (instead of `JOIN_PEN`, 0.35 s, and it applies to a part that opens with `intro` too).
  - **The avatars of the team coming in** (`TEAM_POPS`, a chunk's `profile.pops`: {label, selector, lead, each, fade, tail}): a run of slides that each add one thing is played as ONE slide, its last, with no move, and the first things of `selector`, one for each slide of the run, pop by the clock, `each` apart (0.09 s), each in `fade` (0.22 s), growing from 0.4 and settling (`SPRING`). Four avatars take 0.6 s, not four slides. By the clock and not as very short slides: the next slide is got ready in a slide's hold, so slides of a few pictures would stutter. It is in `fadesAt` and not with the pens, so the move after it goes from all of them in. It works for both runs (`device`, three; `performers`, three): the board's slides are not touched.
    **The missions of the team board pop with the avatars (the user, 2026-11-02: "show missions and avatars same time same speed as we have avatars right now"; written, NOT tested yet):** `with` {label, selector, tally, tail} of `pops`: the slides of that label right after the run ("mission 1…4") are in the run, only the last is played, and the k-th mission pops with the k-th avatar, at the same `each` and `fade`, in the order of the column (top first). `tally` writes the count ("Open - 0…4") as they come in, since the played slide already says 4. `with.tail`: the 0.26 s still of the video's one speed, this being the end of the video. The cursor of the "cursor" variants goes with those slides: it would otherwise appear on the last mission. Nothing to recapture: the board keeps its 11 slides, only the video changes.
  - **Not at this speed:** the dots of a code keep their own quick beat ("in a smooth fast animation"), as much faster: 0.05 s each, and the avatars above. The pen's 30 letters a second and the timers are not moves. A fade that is a share of its move stays one (`swap-out`, `swap-in`: half of it, `quick-out`: a quarter, `LAND`), so a scene's old words go in the first half of the move.

## The comments on Increased Efficiency's videos (the user's pins of 2026-10-30, worked on 2026-11-02: "based on the comments in the /storyboard fix the videos and add done to the finished comments")

Written and captured (2026-11-02, the user's OK; the words and places below carried over), **not played by Claude** (no build, no test; the slides' colors, missions, avatars and order were read from the captured file). Three comments are done. The two of "Schedules, points and urgency" were marked done too, and the user took that off on their page the same day (two saves that changed nothing else), so they stay open until the user says what is wrong. The comments are read with `node scripts/storyboard.mjs vcomments`. What a comment is about is what the video shows at its second, so the seconds below are worked out from the timeline: a comment's words alone can be read two ways.
- **"finish sentence and then start the action / the action "4 missions""** (Missions assigned to individuals and teams, 4.33 s: the pen was finishing and the first missions were in): the missions of the phones no longer come with the first word (`pen` is off this video). The words are written, then **four missions on each phone** (the user, 2026-11-02: "in first scene 4 missions it means 4 missions per phone"; first read as four in all), 12 in all: four rounds, each phone one more, as the two rounds of before (`phones` is how many each phone has), so about 4 s at the video's one speed (12 one at a time would be 12 s). Each new one is under the others with the shortest timer: the longest is on top (`pillTime`). Four fit: a card is about 78 px tall in the video, the last ends near y 631, the screen near y 780. The chapter's `point` goes with them, the phone at the right.
- **"Show Text, then avatars and then missions in sequence"** (8.06 s: the words written, the board empty): on "Or To Teams…" the words, then the team pops at the bottom right of the tablet (`team`, `TEAM_POPS`: the same row and beat as "One shared tablet"), then the four missions, one after the other. **Since 2026-11-02 the missions pop WITH the avatars, at their speed** (see "The avatars of the team coming in").
- **"Show only One mission before going to three. pop the green and do it fast green,orange red in one second"** (Schedules, points and urgency, 7.39 s: just before the third card came): "Timer Colors…" opens on Order Supplies lit and the rest of the board dimmed (`one`, `ALONE`; see "The tablet stays when the video zooms in to the missions"). **Keep the DOM the same in every state.** The words are written; then one slide with no move (`COLOR_RUN`, a `profile.pulse`: `label`, `selector`, `colors`, `each`, `up`, `down`, `grow`, `influence`, `tail`) draws the pill by the clock in `fadesAt`. **One pop (the user, 2026-11-02: "pop once, go over colors then remove the pop, not pop pop pop, it should be a mature good looking animation"; each color had a pop of its own, 1.3 times its size):** it grows once to 1.18 times its size in 0.29 s, goes green, orange, red, a third of a second each, and settles in 0.29 s, on After Effects' curve; a color changes at once, as a timer's color always does. The slide's own picture is the last color (`pulse` in the stage, also what keeps the slide: one that looks like the slide before is dropped). Then the two others come in round it and its pill is green again.
- **"Pull to the right before going up / orange, green, green / orage, orange, green / red, orange, orange"** (14.41 s, on the bottom card, which was still green): the third state is red, orange, orange (`COLOR.inv`; so the tablet after it is red, orange, orange, green, the cards landing as they are; a fresh board, `more`, stays all green). A mission that goes up goes out to the right by 30% of its width, up beside the others and back in (`pull` of a `slides` entry, `RISE` in the spec, `pullKeys` in `components/storyboardPlayerDom.js`), the card it passes going down over the same time. The legs (`PULL`: out 0 to 42% of the time, up 22 to 82%, back 60 to 100%) are each on the slide's Easy Ease in the TIME of the move: a keyframe's offset is in the move's eased clock, so a path sampled evenly in it would run all its legs in the fast middle. The way is longer than a glide, so these three slides take 1.03 s and not 0.76 s: the same speed, not the same time.
- **"show photo of three people AI generated, and then show the text after this one that says there is no need to provide each person ..."** (One shared tablet, 2.58 s: right after the avatars): the chapter `device` is now right after `shared`, and its art is the picture (`view: 'photo'`, `Photo` in the stage, layer `Board` like the phones, so the video swaps it with the tablet as it does the phones), in the tablet's space as the CEO asked (since 2026-11-02 exactly the tablet's frame: see "From the picture into our tablet"). It is `scripts/image-refs/kitchen-team-board.webp`, the AI picture the user already had (three people looking at the Team Board on the wall: the CEO's "picture of the three people looking at the wall"), made `public/storyboard-art/three-people.jpg` by the job `three-people` (no API call). A "Scene in" slide with no words is not played (`directorOf`), so `wait` of a `slides` entry had the pen touch 0.26 s after the picture is in (no video uses `wait` now: see the next point; the option is still there). Then the picture zooms in to its tablet, ours coming in on it, and the claim and the close follow; the video ends on the close.
- **The picture has "A Whole Team Can Share…", the avatars wait for "There Is No Need To Provide…" (the user, 2026-11-03, on the All videos page: ""A Whole Team Can Share One Single Device" should show image of the three persons, then when u zoom in the tablet and before showing avatars say "There Is No Need To Provide Each Person With Their Own Device" before "Each Person Uses A Unique Code To Claim And To Close Missions""; captured, NOT played by Claude):** "One shared tablet" now goes: the picture, its words, the zoom into our tablet (`shared/end`), "There Is No Need To Provide…" on that tablet with no team on it (`device/words`), the three avatars pop (`device/end` to `end-3`), "Each Person Uses A Unique Code…". The states are told in the chapters: `shared` is `art: {view: 'photo'}` with the landing as its `end`, `device` is `art: TABLET_AGAIN` with the `team` steps as its `end`, and `claim` is as it was, so its slides have the same art as before. The landing's state is `TABLET_AGAIN` and not `board({})`, since `lit: 1` of the zoom out at the end of the video before would otherwise stay on.
  - **The picture opens the part now**, and the part `joins` the one before, whose last picture is the tablet: on the All videos page the cross between the two parts brings the picture in, the frame being the same box as the tablet's, so no slide of its own is needed. The first slide of a part has no move (`move = i === 0 ? 0`) and its pen goes by `firstPen`, not by `wait` (`joined` comes last in `tune`), so the video's own `firstPen: STEADY.hold` (1.03 s) gives what `wait` gave: the pen touches 0.26 s after the picture is in ("show photo ... and then show the text"). The other parts keep 0.53 s.
  - **A timer on the tablet** starts where the part before left it (`carryTimers`): it is first seen on `shared/end`, and nothing counted during the picture, so it does not jump back.
  - **Slides:** `shared` went from 6 slides to 4, `device` from 4 to 6, so the board still has 101. `device/end-3` is the only new id and the capture gave it the board's look (`defaultLooks`); `shared/end-2` to `end-4` in `edits.frames` are left over and match no slide. The retyped words of the claim stay on `claim/*`.
- **From the picture into our tablet (the user, 2026-11-02, on the picture of the three people, on the All videos page: "it's like u zoom in to the tablet then fade in our tablet with same boundries as tablet for the frame"; having watched a zoom and then a fade: "the fade in of tablet was so slow I want it to be smooth", then "no I shouldn't see fully the tablet in ai image, I should see the tablet UI asap"; captured, NOT played by Claude):** once the picture's words are written ("A Whole Team Can Share…" since 2026-11-03) there is one move, at the video's one speed (the slide `shared/end`): the picture zooms in to the tablet on its wall while our tablet comes in ON that tablet and grows with it to its frame, so the picture's own is never seen big. Then the next words are written on the tablet (`device/start` drops out by itself: "the right side is never empty").
  - **The box:** `.sec-photo` is the frame of the tablet as the video shows it: 45, 44 to 1173, 856, corners of 34 px (`PHOTO`; worked out from `TABLET`, 1220 wide, and `/tablet-frame.png`, whose frame is 46 to 1236 x 20 to 875 of 1285 x 896, drawn under the flat mask of `components/Storyboard.css`). It was 45, 41, 1127 x 814, corners of 18 px.
  - **The move:** `over` of a `slides` entry (`'over the picture'` in `MOVES`), `landOn` in `components/storyboardPlayerDom.js`. The picture says where the tablet on its wall is: `data-sec-land` on `.sec-photo`, its four corners in the box's px (`WALL_TABLET`, in the picture's px, from lines fitted on its edges to under a pixel). That tablet is seen from the side, about 1.13 wide to 1 tall, ours 1.39, so a plain scale could not keep the same boundaries: at each moment the corners are on their way to the box's (`at`), the picture's `img` goes by the matrix that puts its tablet there and our tablet by the matrix that puts its frame there (`quadMatrix` in `lib/storyboardPlayer.mjs`), 24 samples on the move's clock. Sampled because what the browser makes between two far matrices is not the same for the two: this way one stays on the other, to the pixel. Our tablet's matrix goes at the end of its own `transform`, inside the `scale` and `translate` the video has fitted it with, in px about its origin (`inner`), so it ends exactly as it rests. The old slide stays under the new one, so the picture needs no slide of its own. Nothing of the picture goes behind the camera (w stays 0.98 to 1.7).
  - **The fade:** `LANDING.fade`, shares of the move's time: from 12% to 50% of it, `fadeWithin` (a smoothstep in the time, on the move's Easy Ease 70%, which is slow at the start: the picture's tablet is 31% of the frame when ours is half in, 62% when it is all in). First it was a zoom to the full tablet of the picture and then a fade: the picture's own was seen big and soft, and the fade came after a long wait.
  - **The head of the person on the right** is over the bottom right corner of the wall's tablet, and ours is drawn over the picture, so it is in front of that head for the rest of the move. The later `LANDING.fade` starts, the less it shows and the more of the picture's own tablet is seen. Keeping the head in front would take a cut-out of it on top.
  - Nothing moves in the slides after it: a chapter's ids count its own steps, so `claim/*` keep their ids and their retyped words. `device` has an `end` now, so it is no longer a "plain" scene of the beats (`shown` in `lib/storyboardVideos.mjs`), which changes nothing: `/words` has `beat: false`.
- **The timer on a mission of its own, then the tablet from scratch (the user, 2026-11-03, on the All videos page: "here "Timers Change In Color To Create A Sense Of Urgency" show me just one mission in center, with timer going green, orange, red, for 2 seconds then start the tablet again from scratch with 4 missions posting, the timer mission should be unique"; captured, NOT played by Claude). This replaces the scene as the entries above and "The tablet stays when the video zooms in to the missions" tell it (`one`, `ALONE`, the zoom through `urgency`):**
  - **The mission** ("unique" read as: its own, not one of the four on the board, and it does not go to the tablet): Check Fridge Temperature, `TIMER_MISSION` and `Alone` in `components/sections/EfficiencyStage.jsx`, `view: 'alone'`, a `FlowPart` card at scale 1.6 (534 px wide, as big as the zoomed tablet's cards). `middle` of `FlowPart` (586, `PANEL_EDGE` / 2) centers it on the black at the left of the gray side: the default 521 is the middle of the slide's wider gray side, which the video and the board narrow when no tablet is on the slide. It is bare software, so the plate is black (`blackPlate`) and the zoomed tablet of "Reward Points" crosses to it at the video's one speed, the panel staying at x 1172.
  - **The 2 seconds** are the whole pop: `COLOR_SECONDS`, `each` is what is left of it after `up` and `down`, 0.47 s a color (`COLOR_RUN`, whose `selector` is `alone-pill` now). The timer counts at the scene's `tick`, 10 seconds a second (`tick: 'open'`, `data-sec-tick`).
  - **The tablet from scratch:** "the tablet starts again" is the whole tablet, empty, "Open - 0"; the slides `posted 1…4` are played as one slide by `TABLET_POPS`, at `POST`, the column's count following. The timers on it are the ones the plan has for those missions (by title), not zero: they have been on the board since the team board.
  - **The next words, then the zoom, then the rises (the user, the same day: "show Critical Work Is Automatically Prioritized as soon as showing tablet, and after missions posting but before mission movement", "yeah and zoom in back to tablet right like we have before showing one mission"):** `urgency` ends on the fourth posted mission, with no still after it (`tail: 0` of `TABLET_POPS`). `priority` is `fromBefore`: its first slide, `priority/before`, is that same whole board, and the rule "the right side is never empty" brings the chapter's words onto it, so the old words fade at the video's one speed (`'priority/before'` in `MOVES`) and the pen writes "Critical Work…" on the whole board, about 0.4 s after the last mission lands. This is the first `fromBefore` in the middle of a video (`schedule` and `execution` open theirs): `directorOf` treats it the same. Then `priority/words` is the zoom (`zoomed({cards: 3})`, the framing of the schedules and the points, Prepare Workspace dimmed under the shade), the three rises (`priority/end` to `end-3`, `RISE`), and the zoom out to `TABLET_AGAIN` with `lit` 1, as before. The rises came to `priority` from `urgency`, and their steps of the detailed video with them.
  - **After the capture** the retyped words of `urgency` are on its slides up to `end-6`; `urgency/end-7` to `end-9` have no slides any more (their edits are left over, harmless). The words of `priority` were never retyped. The two open comments of this video ("Show only One mission…", "Pull to the right…") stay open.
- **The two missions by themselves, and the words go before the picture changes (the user, 2026-11-04, on Increased Efficiency, for all its variations: "fade out Timers Change In Color To Create A Sense Of Urgency before going to next art. always fade out before changing art for the whole video. when we say Each Mission Has A Unique Schedule just isolate the two missions without tablet, so hide tablet, keep same two missions when saying Reward Points Can Be Added To Increase Motivation and Timers Change In Color To Create A Sense Of Urgency (change time of top one only)"; written and captured, NOT played by Claude). This replaces, for `schedule`, `points` and `urgency`, the zoom of "The tablet stays when the video zooms in to the missions" and the mission of its own of the entry above; the tablet from scratch, the priority's zoom and the rises are as they were:**
  - **The two missions** (`view: 'pair'`, `pair()` in the spec, `Pair` in `components/sections/EfficiencyStage.jsx`): Inventory Check over Order Supplies, the two the board has on top of its Open column, at scale 1.6, centered at x 586 on the black (`middle` of `FlowPart`; the gray side narrowed to 1172, no tablet), their schedules beside them (`sched`, the group re-centers as they come and go), the points on both (`pts`). The layer is named `Isolated missions`, so the video LIFTS it out of the board of `schedule/before` (`liftSpan`, which puts the layer by its FIRST card): the second card is where the board has its own only because it is as far under the first, 129 + 18 of the board's 1080 units (`PAIR.pitch`; `.chip` and `.mi-column-cards` in components/ReferenceBoard.css; a column is 334 of them wide, the card of `FlowPart` too). The tablet fades over the first half of the move, the cards rise from their place on it to the middle; on a move with `influence` (After Effects' curve) the lift has no overshoot (`liftKeys(…, settle)`). The words of "Each Mission…" are still written on the whole board first (`fromBefore`), then the lift.
  - **The schedules make room, then come; they go, then the missions move back (the user, 2026-11-04, on a picture of the two missions with their schedules: "here the missions go to right before going to left, please fix that, when scdule fade in just move missions to left before faded in and fade out and move missions to right instead of going left before right"; written, NOT played by Claude):** the jump was the video moving the cards twice: `FlowPart` centers its group by the transform of `.sec-flow-inner`, which `morph` moves, and the layer itself was also glided by its FIRST card (`anchorOf`), so the card started a whole step to the right. A FlowPart's layer is now matched by its own box in `morph` (`glideSpan(…, coreOf)`), which fixes it for every section's cards on their own. Then the two steps (`besideOf`, `keysFor` in `morph`): when what is beside the cards (`.sec-after`) comes, the cards move over the first half of the move and it fades in over the second; when it goes, it fades out first and the cards move back after. Those two slides are twice as long so each step keeps the one speed (`TWO_STEPS` in the spec: `schedule/end`, `points/words`; "Reward Points…" is written as the missions move back). No recapture: the slides are the same.
  - **The timer of the top one only** goes green, orange, red (`COLOR_RUN.selector` is `pair-inv-pill`; `pulse` makes only the first card red); the other stays green. The outlines of the points are on `pair-inv-points`, `pair-ord-points`.
  - **The words go first (`clearFirst` in the chunks' profile, `FAST.profile`, so every line of the board's videos and every variation: `middle` and `focus` make their copies after it):** in `directorOf`, where a slide is another screen than the slide before (`uiOf`) and that one has words, a copy of it with no words, outlines or cursor comes between them (`~clear`, labelled "The words go"): the words fade over its whole move (`clear` in the engine: `'fade-out'`, not the half-move `'swap-out'`), at the video's one speed (`STEADY`: 0.76 s on Easy Ease 70 %, 0.26 s still), the software not moving; then the screen changes, and the next words are written once it is in (`penAt` 0). Words the new screen only carries (the scene's own words on its end steps: "Timers Change…" on "the tablet starts again" and the posting) are taken off it and off the slides after it that still say them, so the gray side is empty until the next words ("Critical Work…", on the whole board, as before). Not after a `/before` slide of the same scene (its words are the next screen's). `end: true` (the board chunk only): the video ends with its words gone, since the part after it opens on another screen (the picture of the three people) and the All videos page crosses into it; the parts that end on the board the next one opens on keep theirs. Where it acts: the phones to the team board, the two missions to the tablet from scratch, the end of "Schedules, points and urgency", the picture of the three people to our tablet ("A Whole Team Can Share…" fades before the zoom, "There Is No Need…" comes on the tablet). A zoom in or out is the same screen.
  - **After this capture** the ids of the board's slides did not change (the same steps), so the retyped words and the split design's edits are where they were.
- **The team is the three people of the picture (the user, 2026-11-02: "the avatars now make them 3 instead of 4, and try to find in our files avatars that are close to the AI picture we're zooming in"; captured, NOT played by Claude):** `TEAM` is Adam, Maya and Ben everywhere in this video: the team board, the shared tablet, the claim and the close, and the phones (the third phone was Carla's, now Maya's; Carla is gone). `placeOf` counts from `ROW.end`, so the row still ends at its usual place with three. On the team board three avatars pop with the first three missions and the fourth pops one beat after them (`Math.max(run, joined)` in `pops`).
  **Their faces are generated (the user, 2026-11-02: "generate faces using openai that looks like the guys in ai image and put them in similar avatar frames", then, the API having no credits, "use chrome gpt"; captured, NOT played by Claude):** made in the user's ChatGPT, each from their crop of the picture, in the red polo with the black collar, on the backdrop of the avatar they replace. `scripts/image-refs/face-*.png` are the pictures (the chat is the user's to delete, so these are the only copies), the jobs `face-maya`, `face-adam`, `face-ben` of `scripts/generate-images.mjs` make `public/avatars/team-*.png` from them with no API call: `avatar` is the square to use, so the three heads are the same size in the row, and `avatarFrame` draws the avatars' octagon and gray line. `public/avatars/01` to `05` stay as they are: other videos use them. Chrome did not save ChatGPT's download where it could be found, so each picture was taken from the image viewer (`zoom` with `save_to_disk`), about 900 px square.
- **One sentence over the claim and the close (the user, 2026-11-02, of "And To Close A Mission": "remove this and keep just Each Person Uses A Unique Code To Claim And To Close Missions"):** both chapters have the words `EACH_CODE`; on the board the slides have that sentence retyped and the box of the video's words (`texts`, `vtext`, by slide id, so a new capture keeps them). The pen does not write them again, the scene `close` going on from `claim` with a beat of 0.26 s (`close/words` in `MOVES`).
- **The two closed missions leave at "Teams Are Constantly Guided" (the user, 2026-11-02: "just fade out these two missions when reaching Teams Are Constantly Guided To Take Initiatives On Their Own"; captured, NOT played by Claude):** Order Supplies and Safety Check fade out over the move those words come on, at the video's one speed: the three missions the team closes would otherwise push them down onto the avatars. `cleared` in the state, `gone` on a mission (`InteractiveMissionBoard`: still laid out, not seen, not counted): the cards stay in the DOM, so `morph` fades them on the new slide, on top; a card taken out of the list would fade under the new tablet (`showGone`, on the old slide). The column says Closed - 0, then 1, 2, 3.
- **One speed for a mission being posted (the user, 2026-11-02: "posting missions here should be faster ... a speed of posting missions should be same for all missions in video even in tablet, mission posting speed in "Work Missions Can Be Asigned To Teams on Team Boards" should be a little slower, and take it as refrence for all missions in video"; captured, NOT played by Claude):** `POST` in the spec, the one place to change it: 0.15 s from one to the next, 0.34 s for one to pop in (the team board's 0.09 and 0.22, a little slower; the user: "make a little slower", "0.15").
  - **The phones** took 1 s a round. Their four slides are now played as one, by the clock, like the team's (`PHONE_POPS`; `profile.pops` can be a list): a round at a time, each phone one more (`across` 3: the page has the phones one after the other, so the k-th card of each comes together), each tab counting up (`tally`, of the run itself). About 0.8 s for the twelve. Their steps are named `phones n`, so that they are not the team's `mission n`.
  - **The team board:** its avatars pop with its missions, so they go at this speed there (`each`, `fade` of `with`); the avatars alone (`shared`, `performers`) keep their 0.09 s.
  - **The two missions the tablet zooms out to** (`performers/end`, Restock Front Desk and Clean Break Room, which faded in over the whole zoom): `post` {each, fade, at} of a `slides` entry, `comes` in `morph`: they pop at this speed from 40% of the move, when Open is on the picture, so that zoom takes what their two pops need, 0.82 s and not the video's 0.76 s (`ZOOM_OUT_POST`).
- **After a capture of this board:** a slide's edits are kept by its id, and the ids count the steps of a chapter. The words of "Or To Teams…" and "Timer Colors…" are retyped on the board, so the slides the capture adds would go back to the spec's words and the pen would write them again; the phones have the video's 64.66 px on every slide. So, with `--video increased-efficiency-v3`: `text teams/end-5 bubble/0.0 "…"` to `teams/end-8`, `text urgency/end-4 bubble/0.0 "…"` and `urgency/end-5` (the words the slides before them have), `vmove individuals/end-3 board 64.66 0` and `end-4`, `move individuals/end-3 pointer-hint 64.66 0` and `end-4`. Then `vcomment-set increased-efficiency-v3 <video> <n> done=true`. Capture the whole board: `--only` writes a board of only those chapters. A dev server already running (the user's, on 3000) stops another `next dev` from starting: use it with `--site`, and leave it running.


## All storyboards: the videos scene by scene, editable, apart from the videos

The user, 2026-11-06: "for now hide all the other pages of storyboards, and make me a new one clean for all videos/storyboard, and put the increased efficiency video variation 4 in that storyboard by
just putting what's in the video scene by scene, make sure it's editable just like in figma ... the new storyboard will not be connected to videos at all, so if I change something there it shouldn't
change the video, but it should be connected to the video, meaning if I change a title position it and I hit apply to all insead of apply to unique, it should apply to the whole row of the same video,
I should be able to change UI text not just the titles, I should be able to delete items etc..". Written, NOT captured or tested by Claude.

- **The menu:** only All videos and All storyboards for now (`ONLY_BOARDS`, lib/storyboardAllStoryboards.mjs; set it to null to show every board again). The other boards are untouched and open by
  their address (`/storyboard?video=improved-quality-v2`...). `/storyboard` with no board opens All storyboards.
- **The board** (`all-storyboards`): public/storyboard/all-storyboards.json (its frames), content/storyboard/all-storyboards.json (what you edit). One ROW per video, one frame per scene: the title once
  its yellow line is drawn, then each sentence once its words are written and what it shows is done (its outlines still on). Its stage is `.ad-stage.rc-sb-stage` (the cuts' dark and font), and the
  storyboard loads the cuts' rules (components/remotion/CutParts.css, EfficiencyCut.css).
- **Making a row:** `node scripts/capture-cuts.mjs [--cut increased-efficiency-v3] [--row ie-v4] [--title "Increased Efficiency · Variation 4"]` with the site running. The cut (with the board's retyped
  words and its variation's layout) is drawn at each scene by /cut-stage (components/remotion/CutStage.jsx, Remotion's Thumbnail) in a headless Chrome and taken apart: every piece that names itself
  (`data-cut-part` in components/remotion/CutParts.jsx and EfficiencyCut.jsx) and is seen becomes a layer, its HTML as drawn, its box in stage px, its opacity as seen; a text of the band
  (`data-cut-pin`: the blue label, its line, the sentence) is put at its own box with its color written on it, so each one moves alone. **One click picks one thing** (the user, 2026-11-06: "I should
  be able to select one of them not the phone with it, I shouldn't have to double click to select ... each timer is selectable, avatars, row behind the timers"): a piece inside another piece (a
  phone's avatar: `Phone Adam F avatar`) or in a group that only holds pieces (`data-cut-group`: the closing shifts, each `Shift Adam F avatar`, `… row` with its hatched gaps, `… timer 1`…) is a
  layer of its own, put at its own box with the color and font it had there, and the piece it was in is drawn without it; a group is no layer (the shifts covered the whole picture). Name a new piece
  that way rather than leaving it inside another. Running it again makes that row's frames again; the other rows and what you edited (by frame id and piece key) stay.
- **A row for every video (the user, 2026-11-13: "build the storyboard for all videos using remotion, also redo the increased effeciency storyboard to match its video"; run on 2026-11-16 against the user's running site, the rows checked as data, NOT looked at on the page):**
  `npm run gen:storyboards` (= `node scripts/capture-cuts.mjs --all`, the site running) makes one row for each Remotion cut, in the order of the videos on All videos (`ROWS` at the top of the
  script): `ie-v11` Increased Efficiency · Variation 11 (the film that plays now: layout `story`), `iq-v4` Improved Quality · Variation 4 (layout `ie`), `lo-v2` Live Oversight, `pp-v2` Precision
  Planning, `da-v2` Dynamic Auditing, `rm-v2` Requesting Maintenance. Each row takes the layout of the variation that plays the first time it is made, then keeps it (`--only ie-v11,lo-v2` makes
  just those); a row made for the first time stands right under the other rows of its board. **`ie-v4` and `ie-v7`, the rows the user reworked by hand (the plans Variations 6 and 11 were made
  from), are never touched by `--all`** (the user, 2026-11-16: "build all remotion videos, from increased effeciency to the right side": Increased Efficiency's row to match its video is the new
  `ie-v11`; when another variation plays, give it a row of its own the same way, a new line in `ROWS`). A new cut = one more line in `ROWS`.
  **Every moment, not only every sentence (the user, 2026-11-16: "build all of them in storyboards, each slide should be visible like the stars show a slide with them, basically everything"; captured the same day, the site running; looked at as data only, NOT on the page):** besides each sentence's frame the capture looks at every beat of the plan (`plan.B`: each time something pops, moves, is pressed...) once its motion has settled (the same 0.3 s later), and keeps it as a frame (`<sentence>@<seconds>`, labelled with that sentence and the second) when it differs from the frame before it (`differs`: a piece in only one, moved or resized by over 14 board px, faded by a quarter, other words, or something changed INSIDE a piece, `signs`: its HTML with the digits of its words taken out, so a timer is no change, and the numbers of its styles rounded, so a page that went to another, a row that opened, a card claimed inside its board or a pill's color is one); a sentence's frame is always kept. **The cursor is on the board wherever the film shows it (the user, 2026-11-16: "if cursor is shown in video, show it in storyboard too"):** every stop of the film's cursor is a slide (`plan.cursorAt.stops`, which `cursorPlan` in lib/remotion/cutCore.mjs gives every cut that has a cursor: the cursor ON what it clicks, pressed, 0.04 s before the click does anything, so what the click does is the next slide; on what it points at; in the middle of a swipe or a drag). In most films the cursor leaves right after a click, so no settled moment and no sentence's end ever had it: Precision Planning's row had no cursor at all. The cursor is a piece like the others when two moments are compared (`differs`; a click's yellow ring never is); of two moments that differ by the cursor alone the one with the cursor stays, and a sentence's frame takes the cursor of the moment it repeats. **What is no slide:** the cursor only left (nothing else changed); nothing new (`adds`: things only left or faded, the words gone before the next ones, the film's last fade); no art (`bare`: only the background and words, the same words are on the next slide with their art; the user: "now some have art some just titles"); a moment caught in a move that the next frame, under a second later, shows done (`moving`, the same `shape`: only numbers inside differ). **What never holds still is named by the film** (`plan.moments`, seconds, and `plan.fleeting`, the names of the pieces that are on those slides only: Increased Efficiency's press and each of its three stars by itself at its fullest, `starAlone`, lib/remotion/efficiencyRedo.mjs; the stars and the press are named by whose phone they are on, `Star Maya R`; a fleeting piece that is all but faded on such a slide, under 30 % seen, is left off it: the star before). Increased Efficiency's four slides there: the press on Adam's phone, then the star on Adam's, on Maya's, on Ben's. `--scenes-only` makes the old, sentences-only rows. **A cut's art must name its pieces** (`data-cut-part`; a layer drawn at the stage's size also `data-cut-box`, the element in it that is seen): a row of words with no art means its cut has none (Auditing, Planning, Maintenance, Quality had none until 2026-11-16). **A piece the film shows by its clock must say it is seen:** the cursor (`.rc-hand`), a click's ring (`.rc-ripple`), a yellow outline (`.iq2-mark`) and an avatar are hidden by their own style (`opacity:0`) until the clock writes an opacity on them; the capture used to take that opacity off when it was 1, so on the board those pieces were there (selectable) and NOT SEEN: 186 of them on the five rows made on 2026-11-16, which is why the user saw no cursor ("if cursor is shown in video, show it in storyboard too"). The capture now writes `opacity:1` on a piece seen whole whose film sets its opacity (`takeApart`); the five rows were captured again. `ie-v4`, made before, keeps its unseen outlines (its look is the user's). **An avatar is its own picture, an octagon, never cut into a circle** (the user, 2026-11-16: "it shouldn't be a circle"; `.rc-ma-face`, drawn as Increased Efficiency's `.rc-face`: the picture whole, a drop shadow that follows it). **What a film styles from a wrapper round its pieces** is lost on the board, where each piece stands alone in the frame's stage: the wrapper says so with `data-cut-scope="<class>"`, the capture gives that class to the frame's stage (`frame.stageClass`) with the custom properties the wrapper carries (`frame.stageStyle`), and the film's rules are written for both (`:is(.rc-redo, .rc-sb-redo) .rc-card …` in EfficiencyRedo.css: the yellow strip behind the names, the orange one behind the execution timers, their size and weight; without it those slides looked like the ones before them). The rows made before that day (`ie-v4`, `ie-v7`) do not have it.
- **Editing:** everything the board does (move, resize, scale, look, fill, retype any text, UI text too, delete, Shift+A pieces, the pencil...). A piece has the same key in every scene of its row, but
  nothing is linked (since 2026-11-09, "Nothing is linked" below): retyping its words, a move, a size, a look or a delete is that frame's
  alone until **Apply to all in this row** (the Asset section of the sidebar, and the right-click menu): what was done to it in this frame (moves, scales, sizes, styles, locks; taken out or
  not; never its words) is put on the same piece in every frame of the row (`applyAlongRow`); **Delete in the whole row** takes it out of all of them (`hideAlongRow`). Every board has these two now.
- **The background is fixed in place** (the user, 2026-11-06: "lock the background in all slides, to be editable in color but not position/scale"): a piece marked `data-cut-fixed` in the cut
  (`.rc-bg`, components/remotion/CutParts.jsx) is captured with `data-sb-fixed`, and the board (`isFixed` in components/storyboardDom.js) picks it and changes its fill and look, but has no handles for
  it, never drags, nudges, aligns, pastes a position on, resizes or turns it (its X / Y / W / H / rotation are greyed, a note says so), and a drag from it draws a rectangle; picked with others, the
  others move and it stays. It can still be deleted.
- **Not the video:** the board has no videos and feeds none; the films are made by their plans (lib/remotion/*.mjs), never from this board.

- **Its texts and its line (the user, 2026-11-06: "just make it as a sentence ... remove the black faded on top of the words", "resizing the rectangle should change line limit, but double clicking shouldn't, also make sure font size is editable from right side", "the line between text should be selectable and editable like any path"):** the band's dark fade is not captured. The title, each blue label and each sentence is ONE plain text in a TEXT BOX (`data-sb-box="text"`): its handles set its width (`sizeTo` keeps its height its words'), its lines wrap to it (`.sb-stage [data-sb-box="text"]` in Storyboard.css: white-space normal, height auto, so a retype never re-wraps it), its line height and letter spacing are in proportion to its size (the sidebar's font size keeps them). The line between the label and the sentence is a DRAWING like the pencil's (picked by its stroke; the sidebar's Drawing sets its color and width; on a captured drawing they are its style, `stroke` / `strokeWidth`, put on its path by `applyStyle`, so Undo and Apply to all in this row carry them; its handles set its length).
- **A mission is picked by its card (the user, 2026-11-09: "fix selection of missions to show selection only on mission"; written, NOT tested):** a mission of
  the cuts is laid out in a 1080 px board (its sizes are that board's units, `--ref-u`), so it cannot be trimmed like a phone; its piece says what is SEEN of it
  instead, `data-sb-seen=".chip"` (from `data-cut-seen` on the Card in components/remotion/EfficiencyCut.jsx, written by scripts/capture-cuts.mjs, which also
  records the card's box; the missions already captured were marked once, and a cut's card captured or pasted before is known by its class: `SEEN_BY_CLASS`).
  `seenOf` in components/storyboardDom.js: its outline, handles, snapping, rectangle picking and clicks are the card's; a click on the empty rest goes to what is
  under it; a pasted copy carries it. Use `data-cut-seen` for any other piece laid out bigger than it shows.
- **A piece is as big as what is seen of it (the user, 2026-11-06: "trim the selection to exactly the phone"):** a piece can name the element inside it that is its visible box (`data-cut-box`, a selector: the phones say `.ph-phone`, since a phone is laid out at its full 838 px and shrunk); the capture puts the piece at that box and moves what it holds back by as much, so the board's selection is exactly the phone (236 x 493), its face above it a piece of its own.
- **Its tablet is Variation 2's (the user, 2026-11-06: "change this tablet to the tablet we had in ... variation 2"):** the cuts' tablet (`.rc-device`, components/remotion/CutParts.css; the films too) is the tablet photo's outline (/tablet-frame.png) painted flat black, its screen `#F6F7F9`; the board's stage has no text color of its own (the white it had turned the tablet header's title and icons white on white). **The header has its own colors (the user, 2026-11-10: "fix UI in tablet the back, team board and + and burger menu, it looks gray it should be darker"; written, NOT tested):** the board's title has no color of its own and the storyboard page gives every button the text color round it (`.sb-root button { color:inherit }`), so on the dark page the title and the three round buttons were the page's light gray; now the title is black (`.rc-device .mi-department`) and the buttons' icons the product's blue `#1271b7` (`.ph-iconbtn` in `.rc-stage` and `.rc-sb-stage`: every cut, phones too, and the same pieces on All storyboards), in CutParts.css.

## Nothing is linked (the user, 2026-11-09)

"there is an issue with http://localhost:3000/storyboard, remove the link between slides, each slide is it's own slide, every text is not the same as
others, I should be able to add text, copy from somewhere else with no issue, nothing is linked. for example if I take a text from slide 5 that says 123
and I took it to slide 4, and slide 4 has text saying 234 ... if I change 123 to 000 in slide 4 it shouldn't change it in slide 5". Written, NOT tested.

- **Retyping a text changes that frame's text alone** (`retype` in components/Storyboard.jsx; the CLI's `text` too). Before, it also retyped the
  "duplicates" along the line that still said the same words (the same captured piece in the other frames of the row, pasted / Alt+dragged copies, the
  slides of a duplicated frame) until right-click > Make unique. Make unique and Link again are gone.
- **A copy is its own from the moment it is made** (lib/storyboardClipboard.mjs): pasted (Ctrl+V, on its own board or another), Alt+dragged, or in a
  duplicated frame (a snapshot of the frame's edits), it keeps the words, place and look it was copied with; retyping it, or what it came from, changes
  that one alone. A text "123" copied from slide 5 onto slide 4, where a text says "234", says 123 on slide 4; both of slide 4's texts and slide 5's are
  three different texts.
- **Only a button reaches the other frames:** **Apply to all in this row** (its place, size, scale, look, lock, a chat box's tail; never its words:
  `ROW_FIELDS` in lib/storyboardEdits.mjs) and **Delete in the whole row**; "the same piece" there is the captured asset with the same key in the other
  frames of the row (lib/storyboardLinks.mjs `linkOf`, `linkedLayers`); what was pasted, Alt+dragged, brought in with Shift+A or dropped is its frame's
  own. Copy / paste position on picked frames finds the asset by its key.
- **Older files:** an insert's `link` (what a copy was copied from) is dropped when the file is loaded and ignored if it is there; a frame's `unique`
  list is kept but means nothing.
- **Not changed: the videos.** A text retyped in a VIDEO (a double-click in a player) still changes the other slides of that video that show the very
  same chat box (`info.sameWords`), one caption seen across a scene's clicks, so the words do not jump while it plays. The video text editor's Make
  unique / Apply to all (its look) is another thing and stays.

## Increased Efficiency's Variation 8, quiet words and a voice-over (the user, 2026-11-13; written, NOT played or rendered)

"Give me a variation of increased effeciency with less emphesis on the text and the text flow with the action with the voice on top. It should be shorter and flow better; do not change the current variation, add a new one."
Look `remotion-flow` (`edits.variations` v8 of increased-efficiency-v3, plays now; Variation 7, `remotion-straight`, is untouched and one click away in the inspector's Variations list). The layout `'flow'` of the board's cut
(`FLOW` in `build`, lib/remotion/efficiencyRedo.mjs), rendered as `IE-Flow` (`npm run render:ie-flow` in D:\Documents\Saas\videos), its words retyped as `edits.cuts['IE-Flow']`.

- **Words:** no blue label, one short line each (`FLOW_LINES`), 25 px weight 500, centered, over a soft scrim instead of the solid band (`look.quiet`, `.is-quiet`, `.rc-scrim` in components/remotion/CutParts.css); they fade in with a 10 px drift, no slide across the picture.
- **With the action:** the action starts `FLOW_LEAD` (0.25 s) after the words appear, not once they are written (`c.written = at + FLOW_LEAD`); the words go with the action and the next come in as they go (`FLOW_FADE`).
- **The voice sets the pace:** a scene lasts as long as its action or its sentence, whichever is longer (`voiced`, `voiceSeconds`: the real length of the audio made for those words, else an estimate); never a sentence cut off by the next.
- **Shorter:** ~60 s (Variation 7: 93 s): the priority is one move (out, orange then red, up once), the team moves quicker (`FLOW_TEAM`), the title goes sooner. Straight lines, five people and the orange strip are Variation 7's.
- **Voice:** ElevenLabs, the demos' voice (`lib/remotion/efficiencyVoice.mjs`); `npm run gen:ie-voice -- --layout flow` (after retyping a sentence); files `public/tts/ie/flow/`, copied to the Remotion project's `public/`. A sentence whose audio was made for other words stays silent.

### Variations 9 and 10 (the user, 2026-11-13; written, NOT played or rendered)

"Keep the words same style just less pronounced in terms of timing. You can keep this one variation (8) and another with the above instructions. This variation we can experiment with making it a narration video, instead of just simple sentence, make like a narrator talking to the viewer."
Variation 8 is untouched. Both new ones are layouts of the same `build` (`TIMED` = voice-paced and the action with the words; `FLOW` = the quiet words; `SOFT`, `NARR`):
- **Variation 9, `remotion-soft`, layout `'soft'`, `IE-Soft`:** Variation 7's words exactly (blue label, two lines, band, slide) with Variation 8's timing: the white words come 0.3 s after the label (`SOFT_WHITE`), the action starts with them, they slide in over 0.45 s and out over 0.4 s, half as far (`softWords`), scenes last as long as the action or the voice, the next comes in as they go. Voice: the sentences themselves (`public/tts/ie/soft/`). Not Variation 7's titles beside the missions alone: those are in the band.
- **(Since 2026-11-16 Variation 10 is Variation 11's film with the narrator, not Variation 8's quiet words: the last section of this guide.)** **Variation 10, `remotion-narrator`, layout `'narrator'`, `IE-Narrator`:** Variation 8's quiet one-line words on the screen, but the voice is a narrator talking to the viewer (`NARRATION` in lib/remotion/efficiencyRedo.mjs, one or two sentences a scene in the second person, `cut.voiceTitle` for the title; not what the screen says). A scene lasts as long as the narrator talks (the title too). Voice: `public/tts/ie/narrator/`. To change what is said, edit `NARRATION` and run `npm run gen:ie-voice -- --layout narrator`.

### Increased Efficiency's Variation 11, the storyboard row with the slides added (the user, 2026-11-13; written, NOT played or rendered)

"In storyboard I added some slides to increased effeciency, make me a new variation with our good title UI, then add the voice to it based on the new slides we added."
The row **Increased Efficiency · Variation 7** of All storyboards (`ie-v7/*` in content/storyboard/all-storyboards.json) as the user edited it, read on 2026-11-13: `assign` retyped ("Work Missions Are Automatically Posted Exactly When Due"), `login` ("...Login Or To Sign Into A Device"), `initiative` retyped ("Constant visibility" / "Everyone Can See Who Is Doing What"), `downtime` retyped ("There Is No Confusion About What Needs To Be Done Next"), and three slides added (copies): `teamwork#2` ("Constant engagement" / "Everyone Remains Constantly Engaged"), `initiative#2` (the old initiative words) and `downtime#2` (the old downtime words). The slides' art is unchanged (they are copies), so they are more words over the scene they come from.
Look `remotion-story`, layout `'story'`, `IE-Story` (`STORY`, `STORY_ROW`, `groups` in `turnsOf`, lib/remotion/efficiencyRedo.mjs): Variation 9's title UI and timing (blue label, two lines, action with the words, the voice sets the pace), the row's words and order (17 sentences, ~77 s), the turns of the team shared out between the titles of its scene (tablet: claims | first close | last close; the board without the tablet: 2 claims | claim | close | close). Voice: the row's sentences, `public/tts/ie/story/`; after changing the row, change `STORY_ROW` and run `npm run gen:ie-voice -- --layout story`.

**Variation 11, text placement (the user, 2026-11-14: "variation 11 should match same text placement as in var7 with just the new titles"; written, NOT played):** it has Variation 7's placement: the first four titles BESIDE the missions alone (written in the middle of the empty picture, gliding right as the missions are posted; `BESIDE_MODE` is true for `STORY` too) and the band under the tablet and the pictures after that. Those four keep Variation 7's order (written, then the glide, then the action); the rest keep Variation 9's soft timing. The voice-over is kept as it was made (same sentences, `public/tts/ie/story/`; no new ElevenLabs call): only when the words are on and where they are changed.

**Variation 11, timing (the user, 2026-11-14: "think of timing the new titles in between the previously titles we have in var 7"; written, NOT played):** Variation 11 is Variation 7's film in everything but its story: V7's words, placement, slide, hold times, team pace and the double rise of the priority; Variation 9's softer timing is NOT used here (`STORY` is not `TIMED`). The titles of Variation 7 start within 0.2 s of where they did (the first six), the new ones come in between them: `engaged` between `teamwork` and `login`, `guided` and `clarity` between `initiative` and `downtime`; the scene's turns are shared out between the titles (`groups`, a title goes 0.3 s after its turn). The only change to Variation 7's time is the voice: a title stays on until its voice has said it (`hold`, `acted`), which stretches `sharing` and `cost`. ~102 s (Variation 7: ~93 s, the added titles and the voice).

### Titles panel: add titles and make their voice (the user, 2026-11-14; written, NOT tested)

"Add a way to add titles to the video and the audio generates automatically, like in the inspector: I should be able to see all titles and their sequence vertically, add a title (position always follows the bottom) and generate the voice automatically."
On All videos (`?video=all-videos`), a selected video whose playing variation is one of Increased Efficiency's voiced cuts (`titlesCut`, lib/remotion/cutTitles.mjs: layouts storyboard, straight, flow, soft, narrator, story) has a third inspector tab, **Titles** (next to Comments | Variations; components/StoryboardTitlesPanel.jsx):
- every title of the cut in the order the film plays them (the opening title, then each sentence): its second (a click takes the video there), its label, its words (retyped in place, kept like a double-click on the video), a ♪ when its voice is made;
- **Add a title** at the bottom of the list: label (optional) and words; it comes AFTER the last title, in the band at the bottom (the position is not chosen), stays until its voice has said it; a title added here has a × to delete it;
- **the voice is made automatically**: after an add, a retype or a delete, the panel posts the words to `POST /api/storyboard/voice` (dev only; app/api/storyboard/voice/route.js), which makes the cut from them and has ElevenLabs make the audio of every line that has none (lib/remotion/efficiencyVoiceMake.mjs: the demos' voice; `public/tts/ie/<layout>/<id>.mp3`, a copy in the Remotion project's `public/`, `lib/remotion/efficiencyVoiceAudio.mjs` rewritten). The key stays in `.env.local`. The page reloads that file by hot reload; reload the page if a voice is still not there.
Storage: nothing new. The added titles are keys of the cut's words (`edits.cuts[<cut id>].words`): `add:order` (the short ids, in order), `add:<k>` (the words), `add:<k>:kicker` (the label); the plan (`addedOf` in lib/remotion/efficiencyRedo.mjs) puts them after the last sentence, so saving, merging, the MP4 render all work as before. A title's audio file is `add-<k>.mp3`. (Since 2026-11-16 every board's cut has a voice and the Titles tab, and a title can be put between two: the next section.)

## A voice-over on every Remotion film, and titles put between two texts (the user, 2026-11-16; voices made, NOT played or rendered)

"Add voice over to all videos, with also a new feature where we can put text in between texts and generate the voice over."

**Which films.** The cut each board PLAYS on All videos: Increased Efficiency (its own, since 2026-11-13), Improved Quality (Variation 4, the layout `'ie'`), Live Oversight, Dynamic Auditing, Precision Planning, Requesting Maintenance, Requesting Support, Tracking Expirations, Replenishing Inventory, Exception Management, Reporting & AI (`VOICED_BOARDS` + `VOICE_LAYOUTS`, `titlesCut(board, layout)` in lib/remotion/cutTitles.mjs). Improved Quality's Variations 2 and 3 and Increased Efficiency's Variation 4 have no voice. The boards that play slides have none: this is the Remotion films'.

**One voice system** (lib/remotion/cutVoice.mjs is the guide in code):
- The same ElevenLabs voice as Increased Efficiency and the demos (`VOICE_ID`, lib/remotion/efficiencyVoice.mjs: never changed), the same lines (`voiceLinesOf(plan)`: the title as it is typed, each sentence as its white words start, `c.white`, an added title too), the same rule: a line plays only if the audio made for exactly that text is there (its hash), so a sentence retyped since is silent until its voice is made again.
- A cut has a voice when its plan is made with `story(words, {voice: <the cut's id>})` (lib/remotion/cutCore.mjs); the plan then says `voiceKey`. Its audio: `public/tts/cuts/<voiceKey>/<line id>.mp3`, what was made in `lib/remotion/cutVoiceAudio.mjs` (generated: never by hand), a copy in `D:\Documents\Saas\videos\public\tts\cuts\` for the MP4 render. Increased Efficiency keeps its own (`public/tts/ie/<layout>/`, lib/remotion/efficiencyVoiceAudio.mjs) and its own `Voice` in EfficiencyRedo.jsx.
- **Played by `CutVoice`** (components/remotion/CutParts.jsx), which `CutFrame` draws: every cut made of `CutFrame` has it, on the site's Player and in the render project alike.
- **The voice sets the pace.** In a voiced cut a sentence's `until` is never before its voice has said it (`voiced` in `story`: whatever the cut sets `c.until` to, it reads back as that or the voice's end, whichever is later; `c.untilAsked` and `c.voiceEnd` for the checks), and the title stays until it is said (`B.titleOut`). The length is the audio's own when it is made for those words, else an estimate (`cutVoiceSeconds`), so a film's times settle once its voice is made. With the voices of 2026-11-16 no sentence had to be kept more than about a second and the films are within a second or two of what they were.
- **Making it:** `npm run gen:voice` (scripts/generate-voice.mjs: every board's playing cut, only the lines missing or changed; `--video <board>`, `--force`, `--dry` lists what is said, when, how long each line is and how much room it has, calling nothing). One maker for every cut, lib/remotion/cutVoiceMake.mjs (`storeOf`: where a cut keeps its voice; lib/remotion/efficiencyVoiceMake.mjs only re-exports it). The key is `ELEVENLABS_API_KEY` in `.env.local`, never printed. `npm run gen:ie-voice` still works for Increased Efficiency's other layouts.
- **To give another cut a voice:** pass `voice: <ITS_CUT_ID>` to its `story(...)`, chain its sentences with `st.next` / `st.last` (below), add its board to `VOICED_BOARDS`, run `npm run gen:voice -- --video <board>`.
- **The deployed site** has the voices only when `public/tts/cuts/` and `lib/remotion/cutVoiceAudio.mjs` are committed with the code.

**Titles put between two texts.** The Titles tab (the section above) is on every voiced cut, and between two rows of its list **"+ Insert a title here"** opens a small form there (label, words, Insert and make the voice / Cancel); the form at the bottom still adds one after the last.
- Data: one more key with the added title's others, `add:<k>:after` = the id of the film's own sentence it follows (never capitalized: `UI_TEXT` in lib/remotion/cutWords.mjs). `placeAfter(rows, index, k)` (lib/remotion/cutTitles.mjs) says what a title put after a row follows (a sentence: that sentence; an added title: what that title follows, so they stay together) and writes `add:order` in the order the film plays them. `addTitle(edits, cutId, {label, text, after, order}, k)`.
- The plan: every cut chains its sentences with **`st.next(c, gone)`** (cutCore `story`): once `c` has gone, the titles added after it are said one by one, WHERE `c` was (the band; beside the art when `c` is, with no move of their own), over the picture as `c` left it, each read and said, and only then does the next sentence start; everything after comes later. **`st.last(c)`** after the film's last sentence also says the titles that follow no sentence (none given, as the titles of 2026-11-14 are, or a sentence the film no longer has): nothing is ever lost. **`st.until(c)`**: for a scene that leaves WITH a sentence's words (Increased Efficiency's camera after "Measured execution", Reporting & AI's viewer): it waits for the titles added there. A cut can say them its own way (`st.tell`: Increased Efficiency's, its words' style and its own voice timing). The section films get these through `tellers` (lib/remotion/sectionCore.mjs: `next`, `last`).
- Not there: a title between the film's opening title and its first sentence (the first sentence follows the title by itself).
- All storyboards is not touched: the rows are apart from the films, and a recapture would change the moments' ids (the notes).

**Checked as data only** (nothing played): every plan with no added title and no voice is exactly what it was before these changes (a fingerprint of its beats, sentences and whole state every 0.25 s: all six Increased Efficiency layouts, with and without titles appended the old way, and Improved Quality's Variations 2 and 3); in the ten newly voiced films every line has its audio, none runs into the next one, and no beat of a film falls inside the time a sentence was kept on for its voice; titles put after sentences in the middle of seven films come right after their sentence, never overlap another, and leave no NaN anywhere in the picture.

## A narrator's variation of every Remotion film (the user, 2026-11-16; voices made, NOT played or rendered)

"For all videos add a narrator style voice over variation (do not select it as default) where it's the same video just with a narrator behind it instead of reading what's on screen. This was done perfectly in variation 10 in increased efficiency, so do the same thing for the others, but please fix variation 10 to have the same style as variation 11 so that we have same titles, and the variation have some additional titles you can edit the narrator there to match what is said a little of course as a narrator style."

**What it is.** The look `remotion-narrator` (lib/storyboardVariations.mjs) is on every board that has a cut. It plays the film the board plays, with the same words on the screen, but the voice is a narrator talking to the viewer about what is shown (second person, a sentence or two a line) instead of reading the titles. Since the voice sets the pace, a title stays as long as the narrator talks: the films are 0 to 7 s longer than the ones they tell (the longest hold of a title for its narrator is 2.4 s).

| board | the variation (not the one that plays) | tells | composition |
| --- | --- | --- | --- |
| increased-efficiency-v3 | v10 · Variation 10 · Narrator (it was there) | Variation 11 | IE-Narrator |
| improved-quality-v2 | v5 · Variation 5 · Narrator | Variation 4 (layout 'ie') | IQ-Cut-Narrator |
| live-oversight-v2, dynamic-auditing-v2, precision-planning-v2, requesting-maintenance-v2, requesting-support-v2, tracking-expirations-v2, replenishing-inventory-v2, exception-management-v2, reporting-ai-v2 | v3 · Variation 3 · Narrator | Variation 2 | LO- / DA- / PP- / RM- / RS- / TE- / RI- / EM- / RA-Cut-Narrator |

They were added with `variation-add remotion-narrator "<name>" --id <id> --keep --video <board>`: **`--keep` adds a variation without playing it** (`addVariation(..., {play: false})`). To hear one: select the video on All videos, inspector, Variations, pick it (or `variation-use <id> --video <board>`); pick the other one again to go back.

**Increased Efficiency's Variation 10, fixed.** It showed Variation 8's quiet one-line words; it is now Variation 11's film in every way (the blue label and two lines, the row's words with its slides added, their placement and timing: `STORY` is on for the layout 'narrator' in lib/remotion/efficiencyRedo.mjs) with the narrator's voice. `NARRATION` there has a line for each of Variation 11's titles: the three added ones (`engaged`, `guided`, `clarity`) and `initiative`, which is now about seeing who is doing what; the other lines are the ones the user liked, unchanged (their audio was kept). Its titles ARE Variation 11's: `NARRATOR_CUT_ID` is 'IE-Story', so a title retyped or added in one is in the other. 116 s (Variation 11: 104 s).

**How a cut has it** (lib/remotion/cutCore.mjs):
- the layout `NARRATOR` ('narrator'); a plan's `NARRATION = {title, <sentence id>: what the narrator says}` (each lib/remotion/<x>Cut.mjs, just above `build`); `story(words, {..., ...voiceOf(<CUT_ID>, layout, NARRATION)})`: with the narrator's layout the voice is kept under `<CUT_ID>-Narrator` (public/tts/cuts/<CUT_ID>-Narrator/) and each sentence gets `c.voice`, the plan `voiceTitle` and `narrated`; `voiceLinesOf` says those instead of the screen's words;
- lib/remotion/cuts.mjs: `layouts: {[NARRATOR]: {id: <the SAME id>, make, render}}`: the same id, so the two tellings share their retyped words and added titles; `VOICED_BOARDS[board]` has 'narrator'; the film's component takes `layout` and gives it to its plan; the render project has `<composition>-Narrator` (src/<x>cut, Root.tsx, `npm run render:<x>-cut-narrator`);
- a line with no narration (a title added on the page) is read as it is written.

**Changing what the narrator says.** In the code: the film's `NARRATION`. On the page: a narrator's variation's Titles tab has a second box under each title, what the narrator says for it (kept as the words' key `<id>:voice`, `title:voice` for the title; as typed, never Title Case; `wrapVoice` keeps it on lines of at most 100 letters); emptied or typed back as the script has it, the script's line is back. The voice of a changed line is made at once by the panel; from the command line: `npm run gen:voice -- --layout narrator` (every board; `--video <board>` for one). The route also makes the voice of the film's other telling when a title is added or retyped (they share the words).

**Checked as data only** (nothing played): every film and variation there was before is exactly what it was (fingerprints of 23 plans); each narrator's film has the same titles on the screen as the film it tells, a narrator's line for each that is not the screen's words, audio for every line (127 made, 14 of Increased Efficiency's kept), no line running into the next, and no beat of a film falling while a title is held for its narrator; a line retyped for the narrator is said as typed and changes nothing in the film it tells; a title put between two is on both and read as written.

### The script over the video on the page, and smooth titles (the user, 2026-11-18; written, NOT tested or played)

"Add the narator script for each scene on top of the video and the title down should go through the whole script for that specific scene. The title in video should have a smooth animation." A first try drew the script inside the film, at the top of the picture; the user: "not in video! I mean on top of it in the website UI so I can edit it and generate voice". It was taken out of the film the same hour.

- **The script box** (components/StoryboardScriptBar.jsx, drawn by components/StoryboardRemotionCut.jsx; `.sb-av-script` in StoryboardRemotionCut.css): on All videos, a board that plays a narrator's variation (the plan says `narrated`) has a text box in the room between its purple title and its picture, as wide as the picture and 268 px tall, five lines (the user: "make it bigger vertically"; that room, `ALL_LAYOUT.headGap` in lib/storyboardAllVideos.mjs, went from 188 to 300 for it, on every video of the page). It is the page's: never in the film, nor in an MP4.
  - **Only the text box** (the user, the same day: "make it cleaner and give me more space remove that generate voice and put it on the right side or when I click ctrl+enter. for the left remove it, keep it clean"): no label, no scene counter or arrows, no status line, no big button.
  - It shows what the narrator says for **the scene the video is on** and follows the video as it plays. A scene is a title of the film, from the second its label comes in to the next one's; the opening title is the first.
  - **Retyped in place:** a press in the box stops the video. Enter, or a press anywhere else, keeps it; Shift+Enter is a new line; Esc leaves it as it was. Kept as the Titles tab's second box keeps it: the words' key `<id>:voice` of the cut (`title:voice` for the title), as typed, on lines of at most 100 letters (`wrapVoice`); emptied, or typed back as the script has it, the script's line is back. A title with no line of the narrator's (one added on the page) shows what is read, as a placeholder; typing gives it a line.
  - **The voice: Ctrl+Enter in the box, or the small round note button inside its right end** (blue: no audio for these words, press to make it; green: made; pulsing: being made; red: it could not be, the reason in its tooltip). Either keeps what is typed, then ElevenLabs makes the audio of every line of this film that has none for its words (`POST /api/storyboard/voice`, dev only: the Titles tab's route, the demos' voice). Keeping a line does NOT make its voice here (the Titles tab does it on every change), so nothing is spent on a line still being written.
- **The page round it** (the user, the same day, with a picture): in a video's purple head the name is at the left and the status, the Export MP4 button and the length are at the right (`.sb-av-right`; they were at the left of the name). The script box has the same room over it and under it as there is between the picture and the timeline, 40 px (`ALL_LAYOUT.headGap` = 40 + 268 + 40, lib/storyboardAllVideos.mjs, on every video of the page), and the look of a slide's notes on the boards (`.sb-notes`: #262626, a 2 px #3b3b3b border, 34 px Inter).
- **The narrator plays on every board that has a cut** (the user: "choose narator as default for all videos"): `variation-use` of each board's narrator variation, 2026-11-18 (Increased Efficiency v10, Improved Quality v5, the twelve others v3; four were already picked by the user). The other variations are one click away in the inspector. A comment belongs to the variation it was pinned on, so the pins of the films that played before show again only when those are picked.
- **The title stays for the whole script** by itself: the voice sets the pace (`until` is never before the voice has said the line, lib/remotion/cutCore.mjs `story`), so a longer line keeps its title on longer: by the audio's own length once the voice is made, by an estimate from its letters until then.
- **The white words are what the narrator says** (the user, the same day: "now make title down say what's in narator but like keep same size just show word by word when narator reaches it", then "with grayed out a bit on what's next"; `SAID`, the plan's `saidOf(c)`, lib/remotion/cutCore.mjs; `Lines` in components/remotion/CutParts.jsx; narrator's variations only; written, NOT played):
  - Under the blue label, at the title's own size (34 px), the narrator's line for the scene instead of the title's words. The words still to be said are there grayed out (40 %), each turning white as the voice gets to it.
  - **Short lines that roll** (the user, with a picture of two lines of 45 letters: "some titles are too long do not cross a limit like 'The Lesson Doubles / As A Written Notice' and then when next line is ahead and we read a line move it up and show next line down while fade in and fade out the other one"): the line is cut into lines of at most 26 letters (`SAID.max`: about as wide as the films' own titles), all nearly the same length (`linesOfWords`). Two are seen: the one being read and the next one, grayed, under it. When the voice gets to the lower one and another is left, everything moves up one line in 0.5 s (`SAID.roll`): the line read goes up fading out, the lower one takes its place, the next comes up into the lower place fading in. The last two lines stay as they are. All the lines share one box, two lines tall and as wide as the widest, so the label at the left never moves.
  - **When a word turns white** is worked out, not measured: the voice's own length shared out by letters, a comma counting 3 letters more and the end of a sentence 6 (the voice pauses there). It can be a little early or late on a word; `SAID.comma` / `SAID.stop` are the numbers to tune.
  - **Nothing else changes:** the film's seconds are still the title's (the action starts when the title would have been written), the title's words are still the cut's (the Titles tab, the board's other variation), the opening title in the middle is still the film's title, and a title with no line of the narrator's is written as before.
  - A double-click on those words in the video now retypes the NARRATOR'S line (`<id>:voice`, kept as the script box keeps it), not the title; make its voice from the script box (Ctrl+Enter or the note button).
- **Smooth titles** (`SMOOTH`, the plan's `smooth`, lib/remotion/cutCore.mjs; in the film, narrator's variations only): the same seconds as the film it tells, so nothing after a title moves; other curves. The label and its words glide in 56 px (the films: 170) to a soft stop, fading in over the whole move; each white word fades in over 0.55 s (0.3) moving 0.28 em (0.6), so several are coming at once and the sentence washes in instead of being typed; it leaves from rest, gently, fading over the whole move. Words beside the art (`besideOf`) and the opening title (it goes up 16 px as it fades) the same way. Curves: `GENTLE`, `SETTLE`, `DEPART`. To give them to the other films: `smooth` in `story` is `!!narration`.

## A Media mission's lessons as the product shows them, and Live Monitoring's film (the user, 2026-11-18; drawn by the capture, checked as data, NOT looked at or played)

The user, with a picture of a Media mission's card branching down to its three lessons ("1/3 Audio", "2/3 Image", "3/3 Video"): "for all media missions show the actual media UI not just a check mark, maybe show it on the right side, once u click on it then show next one as I sent it".

- **The rule (every Remotion film):** an opened Media mission glides to the left and STAYS OPEN; each lesson the cursor presses pops at its right as the product's own viewer, one beside the other in the order they are pressed; a purple line branches out of the mission (over the viewers, down into each one's top); the lesson's row gets its check when its media has played, not at the press.
- **One place:** `lib/remotion/sectionCore.mjs`: `MEDIA` (a viewer, 252 x 318 in its own px), `mediaLayout({n, k, gap, lead, drop})` (the panel and `n` viewers centered in the room together: `shift`, `x(i)`, `mid(i)`, `y`, `from`, `trunk`), `mediaAt(t, at, {length, run})` (`pop`, `line`, `played`, `clip`, `playing`, `done`, `end`: the bar runs through the lesson's length in `MEDIA_RUN` s, a time-lapse; a video's picture goes on in real time). `components/remotion/SectionParts.jsx`: `MediaCard({m, name})` (kinds `audio`, `image`, `video`, `quiz`; targets `media-<id>`, `-body`, `-bar`, `-s<i>`, `-submit`) and `Branch({b})`; styles `.rc-sp-media*`, `.rc-sp-branch` in SectionParts.css.
- **Automated Coaching** (`VIEW` in coachingCut.mjs): Stock Shelving's three lessons: "1/3 Video" (`/demo-quality/shelving-training.mp4`), "2/3 Audio" (Storage Rules; its bar runs under "Read aloud", the viewer is outlined under "Podcast style", its text is Spanish after the translate), "3/3 Quiz" (the cursor ticks the two right statements and presses Submit & Close). Then the mission, the viewers and the lines all go off to the left as the camera moves to the Timeline.
- **Reactive Training** (`VIEWERS` in reactiveCut.mjs, viewers 1.25 times bigger): How To Inform Management: "1/2 Audio" (the notice's text, outlined: the written notice), "2/2 Quiz".
- **Live Monitoring** (`LM-Cut`, lib/remotion/monitoringCut.mjs + components/remotion/MonitoringCut.jsx + `.css`; `MonitoringStage` got `bare`, `rows`, `runRows`): one big board edge to edge, the words in the band; no cursor (nothing is clicked). Rows are outlined up to their state's column with the column's title (its own `BoardMarks`, as Live Oversight's); the alert is the lesson's card and the Performance Delays ticket (`CHAIN`). Registered as the other films are (cuts.mjs with its narrator's layout, components/remotion/index.js, `LOOKS`, `VOICED_BOARDS`, `ROWS`: `lm-v2`, the videos project: `LM-Cut`, `LM-Cut-Narrator`).
- **Made:** Live Monitoring's two voices (`npm run gen:voice -- --video live-monitoring-v2 --layout narrator`, and `--layout plain`: the film as it is told without the narrator, whatever variation plays); the rows `ac-v2` (27 frames), `rt-v2` (24) and `lm-v2` (11) on All storyboards.
- **Doubts to look at:** Live Monitoring's list scroll assumes 42 px rows; Reactive's viewers and the branch's start during the glide; Coaching's quiz is shown in Spanish because it comes after the translate.

## The tablet comes in at the plus (the user, 2026-11-19; drawn by the capture, checked as data, NOT looked at or played)

The user, on Requesting Maintenance's first scene (the Open section with its two missions, the plus by itself beside the tab, the cursor on it): "now fix this plus button when we reach it show a tablet then open knowledge base, like take those missions with the open to the tablet and then open the knowledge base".

- **What it means:** the plus is the tablet's, so it is shown ON the tablet. What it opens is the On-Demand list (the user's "knowledge base" here: the list the request is picked from; the product's Knowledge Base is under the tablet's menu and is not what a request is made from). If the user did mean the Knowledge Base screen, only the tablet's overlay changes (`SectionTablet`'s `drawer`).
- **The scene (Requesting Maintenance, Requesting Support):** the Open section alone, no plus -> the sentence is written -> the tablet fades in while the section's tab and cards glide and shrink into the tablet's Open column (`tabletLanding`: each piece mixes from its free place and scale to its place on the tablet over `M`), then the tablet's own column cross-fades in (`--rc-land`) -> the cursor presses the tablet's plus (`.tbl-header [aria-label="Add"]`) -> the On-Demand list opens on the tablet -> the cursor picks the request (`demand-<id>`) -> the list closes, the request pops in at the bottom of Open, its timer from 00:00:00 -> the cursor opens it on the tablet (`.mi-card-button[data-mission-id="req"]`), the tablet goes as the panel comes.
- **Where:** lib/remotion/sectionCore.mjs (`TABLET`, `tabletLayout({tab, col})`, `tabletBeats(at)`, `tabletLanding(t, at, free, L)`, `tabletPlus(layer)`, `tabletCard(layer, id)`; its STYLE header says when a tablet is allowed), components/remotion/SectionParts.jsx `SectionTablet` (MotionBoard's `MotionTablet` + `column` + `drawer`), the two plans and components (layer `tablet`, piece `Tablet`). The geometry is Increased Efficiency's (`TABLET`, `UNIT`, `BOARD`, `boardPoint` of lib/remotion/efficiencyCut.mjs).
- **The rows:** rm-v2 (35 frames) and rs-v2 (38) made again; the five notes of rm-v2 whose moments got new ids were put on the frames that show those moments now (`note`, `forget`). Two of them ask for "no tablet" on the moments that now have it: they are the user's of 2026-11-16, superseded by this request.
- **The first 5 videos of Operations and of Training as slides (the same message):** nothing was removed from the board. Made again because their film's seconds had moved (the voice-over): iq-v4, lo-v2, pp-v2, dt-v2. Already current: ie-v11, da-v2, ac-v2, rt-v2, lm-v2. New: ce-v2 (Automated Certification, Training's 5th, whose film was built for it). Not touched: ie-v4, ie-v7 (the user's plans), te-v2, ri-v2, em-v2, ra-v2 (past the first five).

## Automated Certification's Remotion cut (2026-11-19; drawn by the capture, checked as data, NOT looked at or played)

Built because the user asked for the first 5 videos of Operations and of Training as slides, and Training's 5th had no film. `CE-Cut`: lib/remotion/certificationCut.mjs (the plan: `PERSON`, `COURSE`, `CERT`, `CHAIN`, `PAN`, `UPLOAD`, `TREE`, `BOARD`; sentences given, renew, upload, courses, reassign, kept, missed, lessons, lesson, lessonMissed, dashboards, conclusion) + components/remotion/CertificationCut.jsx (layers `chain`, `upload`, `certs`, `people`, `tree`, `board`). Registered as every film is (cuts.mjs with its narrator's layout, index.js, `LOOKS`, `VOICED_BOARDS`, `ROWS`: `ce-v2`, the videos project: `CE-Cut`, `CE-Cut-Narrator`).

Doubts to look at: the web pages are drawn 1.44 times bigger, so their lower rows are under the band; the upload scene is Leo T's (the thread is Anna F's elsewhere); the single lesson's dates were computed (03-08-2027, due 03-22-2027) where the slides say 12-08 / 12-22-2026; "missed" posts the lessons again after "kept", as a reset.

**Changed on 2026-11-22 from the user's comments** ("Automated Certification: the comments of 2026-11-22", at the end of this guide): the arrow goes down to the renewal mission, which opens in Anna F's phone (the upload is hers now); there is no tree: Certifications stays and her phone opens on top of it. `UPLOAD`, `PAN`, `TREE` and the layers `upload`, `tree`, `board` are gone.

## A narrator's film follows his voice (the user, 2026-11-19; checked as data in node, NOT played or rendered)

The user: "make all scenes animation follow exactly what is in the text, basically following exactly what is the guy saying time wise, and finishing as soon as he finishes, for example make
poping missions faster, slower etc..", "make it so that if I change the narator script the animation times itself automatically", and, watching the first try, "I still see the action
finishes before the narator".

**What it does.** In every film told by the narrator (the layout `narrator`: all 16 boards, Increased Efficiency's Variation 10 too) the action of a scene starts 0.25 s after his first
word and ends on his last one. A scene whose action is longer than his line is played faster, a shorter one slower: everything in it by the same amount (missions posted, a claim, the
cursor, a camera move). The films told without the narrator do not change.

**How.** The plan of a film is still made in its own seconds, at the films' own speeds. `story` (lib/remotion/cutCore.mjs) then has two clocks, `FIT`:

- `realAt(t)`: the film's real second for a second of the plan; `planAt(T)`: the other way; `since(t, from)`: the real seconds between two of the plan's.
- For each sentence the narrator says, the plan from `c.written` (his first word + `FIT.lead`) to `c.done` (the end of its action) is played in the time his line takes from there,
  less `FIT.early`. The speed is kept between `FIT.min` (0.08) and `FIT.max` (2.5): past 2.5 the scene outlasts the voice. The floor was 0.25, and a scene whose only action is an outline popping was held
  after it; the user, asked: "yes stretch them to full line too the outline": such a scene is now slowed as far as his line needs.
- **The opening title is written as he talks** (the user: "also the title should be slowed down, word by word following narator"): its words come one by one over the whole of his
  title line, each when its share of the title's letters has been said (the plan's `titleSaid` {from, seconds}; `TypedTitle`, components/remotion/CutParts.jsx; a cut that keeps its
  voice its own way says the line's length with `st.titleSeconds`). A yellow line under the title is drawn once the last word is there.
- The words go `FIT.pad` s after the action and the voice have both ended; between two sentences the film plays at its own speed.
- A line's length is its audio's when it is made for exactly those words, else what its letters take (`cutVoiceSeconds`). So retyping a narrator's line (the script box over the video,
  the Titles tab, a plan's `NARRATION`) times its scene again at once, by the estimate, and exactly once its voice is made (Ctrl+Enter in the script box, or `npm run gen:voice -- --layout narrator`).

**Rules for a cut (new ones too).**

- The component draws at `t = cut.planAt(frame / fps)`; the plan's length is `told.realAt(B.total)`.
- A sentence says when its action ends: `c.done` (sectionCore's `acted`, `shown`, `each` do; `read` says `c.reads`: nothing under the words, it stays as long as he talks). None
  said: 0.3 s before the second the cut asked its words to go.
- **A timer shown and a clip that plays are in REAL seconds**: `told.since(t, B.x)`, never `t - B.x`; `agingOf({real: st.realAt, ...})`, `mediaAt(..., {real: told.realAt})`. Timers
  still tick a second a second whatever the speed of their scene.
- The voice's lines start at `realAt(c.white)` (`voiceLinesOf`), the narrator's words turn white by real seconds (`Lines`, components/remotion/CutParts.jsx).
- The page: `plan.seconds`, the script bar's rows and the Titles tab are in real seconds; a scene is asked for by the plan's (`sceneAt(planAt(t))`); the capture asks /cut-stage for the
  plan's seconds (CutStage converts them).

**A scene that hits a limit** is fixed with its narrator's line, not the code: a longer line slows a rushed scene, a shorter one tightens a slow one. To see every scene's speed, make
the plan in node and read `plan.fitOf(c)` ({from, to, rate, hold}) for each of `plan.captions`.

**Comments pinned before 2026-11-19** on a narrator's film keep their second, but the film's seconds changed: a pin may now be on another moment.

## All storyboards: the narrator's line over each slide, one-line notes, the same words retyped together (the user, 2026-11-19; written, NOT tested or looked at)

Three messages of the user, one after the other: "make notes narator for that slide, and put notes above the slide", "make notes just a line vertical height that expands when I select it", "make narator script for the scene when I edit it for one slide all slide that has same text gets edited in slide itself and on the narator block under slide".

- **Where the notes are (All storyboards only):** number bar (112), 40, the notes (one line: 98), 40, the picture; nothing under the picture. `ABOVE = {gap, notes, open}`, `GEO_ABOVE`, `geoOf(board)` in components/Storyboard.jsx; the board's layout is `layoutFrames(frames, lines, geo.layout)` (barGap 178, no notes under), so the rows are 1450 apart where they were 1730. Every place that used the frame's box (`HEAD + FRAME.h + NOTES_GAP + NOTES_H`) uses `geo.head + FRAME.h + geo.foot`. Other boards: `GEO`, unchanged.
- **One line that opens:** `.sb-notes-wrap.is-above` is the line's place; `.sb-notes-pop` in it is absolute and as high as the line (the textarea does not wrap and is clipped); `:focus-within` makes it `--sb-notes-open` (320) high, over the top of the picture, the note wrapping and scrolling. It closes when the cursor leaves.
- **What the notes say:** `value = note || frame.narration`. `frame.narration` is what the narrator says during the frame's scene (every frame of a scene has it), written into public/storyboard/all-storyboards.json by the capture and by `node scripts/storyboard-narration.mjs [row ...]` (no site needed; 476 frames on 2026-11-19; not ie-v4 / ie-v7). It comes from lib/remotion/cutNarration.mjs `narrationOf(board, edits)`: the lines of the film's narrator variation as its voice says them (`voiceLinesOf` of the plan made with the layout `NARRATOR` and the board's words). `.is-said` (a quieter blue edge) tells it is the film's line, not a note. A frame with a note of its own that does not start with the narrator's line shows that line over the note when it is open (`.sb-notes-said`).
- **The same words are one text in a row:** `onNote` and `retype` go through `retypeAlong(e, cur, video, frames, from, key, before, after)`: in the frames of the same row, a note (or the narrator's line shown as one) equal to `before` becomes `after`, and so does the same text of the same piece and any text box (`data-sb-box="text"`: the sentence, the label, the title) holding `before`. Words are compared with their spaces flattened; an empty text links nothing. `wordsIn` reads a text as the board shows it (`texts` of the frame's edits, else lib/storyboardHtml.mjs `textsOf` of the piece's asset, kept by asset).
- **Not the film:** nothing typed on that board reaches a film. To change what the narrator says in a film: the Titles tab or the script box of the All videos page (or the plan's `NARRATION`), then `npm run gen:voice`, then `node scripts/storyboard-narration.mjs` so the board follows.

## All storyboards by section (the user, 2026-11-19; written, NOT tested or looked at)

"the slides are quite slow, make an expand button to show a section by itself like operations/training ... and add categories training and operations all in different places so I know. and remove what variation the slide is".

- **One section at a time:** the buttons beside the board menu (`.sb-secs`): Operations (its first five videos), Operations 6-11, Training, Earlier plans (ie-v4, ie-v7), All. `Sectioned` (components/Storyboard.jsx) keeps the choice (`storyboard:section` in the browser) and gives `Board` only that section: `sectionView(video, section)` of lib/storyboardAllStoryboards.mjs filters the rows and their frames. The board is the same component (not made again), so Undo and what is being edited stay; the rows of the section start at the top, where the others were.
- **Sections:** `sectionsOf(chapters)`: a row's group is the group of its film's board (`BOARD_GROUPS`); a group with more than five films (`PER`) is two sections; ie-v4 and ie-v7 are "Earlier plans". A new group (Risk, Knowledge) gets its section by itself once it has rows.
- **Category and names:** `chapter.group` is drawn over the row's label (`.sb-section-group`); `plainTitle` takes "· Variation N" off a row's name on the board (not in the captured file, nor in `ROWS` of capture-cuts.mjs: the rows are still made and named the same way; a name retyped on the board is kept as typed).
- **Why it was slow:** 505 frames were laid out and drawn; Operations is 223, Training 99.

## Dynamic Auditing: what the audit raises is one tree, and the camera pans over it (the user, 2026-11-16; drawn by the capture and checked as data, NOT played)

Of this film, with a picture of "A Hazard Is Filmed On The Spot": after it, it "should show answer yes on the right and the purple arrow coming from it to correct safety hazard and then move right to left to show next just like requesting maintenance"; then "instead of just popping things, I want it to be like a camera paning for example in north building auditing the camera should move down as if like we are paning in the same tree".

It was four screens of small cards that cut from one to the next. Now (lib/remotion/auditingCut.mjs `TREE`, `treeAt`; components/remotion/AuditingCut.jsx `Tree`):
- the audit's panel STAYS OPEN and glides to the left; its **Yes is at the right**, in the trigger's color (`s.trigger` of `AuditPanel`: `trigger: 'yes', flip: true`, as Requesting Maintenance's request);
- "A Hazard Triggers A Corrective Mission": the mission **Correct Safety Hazard** pops at the right of that Yes, **the purple arrow from the Yes to it** (level with the Yes row: `TREE.yes`, 345), outlined;
- "The Video Goes With The Mission": **the camera goes on** (everything moves right to left; the audit goes off to the left, fading), the mission in the middle; the cursor opens it and plays the video;
- "The Video Goes With The Mission", again (the user, the same day, with a picture of the open mission: "here scroll down to show video"): once the cursor plays the video the panel scrolls down to the evidence so the video is whole (`B.toVideo`, `FIX_SCROLL`; `CorrectivePanel` takes `scrollMix`);
- "Response Times Are Measured Per Mission" (the user: "show the mission go to claim wiht avatar then closed and then highlight, and show that mission closing while The Video Goes With The Mission fades"): the mission's panel folds back into its card WHILE the words before it go (`B.fold = st.until(evidence)`); the three sections' tabs come (Open - 1, Claimed - 0, Closed - 0) and the card glides under Open; an avatar pops at the left of Open, takes the card to Claimed and sits at the name's place (her name, the execution timer from 00:00:00), takes it to Closed (gray, timers stopped); THEN its execution time and who are outlined. As Requesting Maintenance does it (sectionCore `boardLayout`, `rideAt`; SectionParts `Tab`, `Rider`; `SECT`, `SEAT`, `B.sections` ... `B.rested`). At the next sentence the tabs go and the closed mission glides back to its place in the tree, the avatar still on it (`B.unsect`), then the camera moves down. (`PANEL` now lives in lib/remotion/sectionCore.mjs so this plan can use the section films' helpers; auditingCut.mjs re-exports it.) The film is 91.5 s;
- "A Follow-Up Audit Is Assigned By Itself": **the camera moves DOWN**, an arrow drawn down from the mission as it goes; the follow-up audit pops under it (the mission still seen at the top of the picture);
- "An Issue Triggers Training For Everyone": **the camera goes on, right to left** (the user, the same day: "show north building audit-2 to their left like pan right to left and show those missions branching"; it first went down again, along a trunk from the Yes): North Building Audit-2 is now at the left and a line out of it branches to the two trainings, which pop at its right, one over and one under its level (`TREE.train1`, `train2`, `bus`, `cam.train`; `B.across`); the cursor opens one as before.
One layer (`tree`) holds the panel, the cards, the arrow and the lines in the tree's own space; `stateAt(t).tree.cam` is how far the camera has gone and the layer is drawn that far up and to the left. The cards and the level arrow are the section films' pieces (components/remotion/SectionParts.jsx `Card`, `Arrow`); a line is drawn as the camera goes, its arrowhead once it is there. The narrator's variation has it too (the same plan). The row `da-v2` of All storyboards was made again from it (it had no notes). **For the other films: something a thing raises is not a new screen; put it in the same tree and move the camera to it.**

## Automated Coaching, from its comments: a tall phone, the lessons inside it (the user, 2026-11-19; checked as data in node, NOT looked at or played)

Three pins on the narrator's variation (`node scripts/storyboard.mjs vcomments --video automated-coaching-v2`), placed on the film's timeline before anything was changed:

| second | where | comment | what the film showed there |
| --- | --- | --- | --- |
| 24.17 | on the band's label, under the mission | "move it the text to the right and expand the phone vertically" | the mission at the left, the video's viewer and the text's popping at its right, the words in the band under them |
| 32.73 | under the viewers | "Finger play video, play audio and quiz" | the video had played by itself as it popped, the text was read by itself |
| 47.97 | under the viewers | "expand and collapse video, same for audio and pop quiz to the right" | the three viewers side by side |

The last one could be read three ways, so the user was asked where the video and the audio open: **"Inside the phone"** (only the quiz pops at the right). They then retyped it ("expand and collapse video, same for audio inside the mission and pop quiz to the right with big size and center everything") and, reading the first try, added: **"show quiz coming from left without closing audio"**.

- **The phone expands vertically, its words at its right.** The lesson still opens in the room's middle over the band, under "seconds" (those words start on the three phones, so they stay in the band). As they go (`B.tall = st.until(seconds)`) the phone grows taller from its middle (its own height 573 -> `TALL.h` 764, seen 1.1 times: 396 x 840) and glides to the left, and the band's color goes (`told.shadeAt`). From "video" to "quiz" the words are at the phone's right (`beside`, cutCore's `BESIDE`: the blue label over the white words, their left edge at `WORDS_AT.x`), each level with what it is about (`told.followOf`: the row, the open lesson, the translate button; the quiz's words stand over the quiz). The band and its color are back as the camera goes on to the Timeline.
- **A lesson opens inside the phone.** `MediaMission` (components/sections/trainingParts.jsx) takes `height`, `bodies` {row id: a node} and `open` {row id: 0 to 1}: the row unfolds under itself, the rows under it make room, and it folds again (`.sec-co-open`; `OpenedMission`'s Media body draws a row's `body` under it, nothing else of the product changed). The player is `MediaInline` (components/remotion/SectionParts.jsx, `.rc-sp-inline`): the viewer's body and play bar with no header.
- **The finger plays them.** Nothing plays by itself: the cursor presses the video's row, then the round play on its picture (`media-video-start`); the text's row, then, under "audio", the bar's play (`media-text-play`). `mediaAt` runs from that press. The row has its check once its lesson has played; the video folds then; **the text never folds** (it is seen turning Spanish, and the quiz comes without closing it).
- **The quiz, big, from the left:** the product's viewer (`MediaCard`, 1.7 times: 428 x 541) under its words at the phone's right, the two centered in the picture's height, the phone, the quiz and the words centered in its width (`QUIZ_AT`). At its row's press it comes from the left, out of the phone's side (150 px, fading in, one move; no pop), an arrow from the phone to it at the quiz row's level; the cursor ticks and sends it as before.
- **Where:** lib/remotion/coachingCut.mjs (`TALL`, `WORDS_AT`, `QUIZ_AT`, `OPENS`, `SHUT`, `TAP`; beats `tall`, `video`, `videoPlay`, `videoDone`, `videoShut`, `text`, `read`, `textDone`, `es`, `quiz`), components/remotion/CoachingCut.jsx. sectionCore's `tellers.say` takes cutCore's options (`{beside}`).
- **Only this film.** Reactive Training's "How To Inform Management" still shows its two viewers at the mission's right (2026-11-18); it was not commented on.
- **Not changed:** the sentences, the labels and the narrator's lines, so no voice is made again. The narrator's film is 78.2 s (was 80.1).
- **Still to do by the user:** watch it; tick Done on the three comments (they are still open, their pins show); make the row again: `npm run gen:storyboards -- --only ac-v2` (the site running). The row's slides still show the three viewers until then.
- **Doubts to look at:** the phone's height is estimated from the CSS (507 px of page + 221 for the open video, in 764), not measured: if the Estimated Time is cut at the bottom while the video is open, raise `TALL.h`; the words' places before they are measured (`TALL.row`); the arrow to the quiz is level with where the quiz's row is ESTIMATED to be with the text open (`TEXT_OPEN` 160), not measured; the video plays for about 1.4 s in the narrator's film, because his line there is short (a longer line gives it longer).

## Automated Coaching: "adds up" shows its line, part by part (the user, 2026-11-19; checked as data in node, NOT looked at or played)

The user retyped the narrator's line of the scene "Minimal Loading" ("Scheduling one to two micro-lessons per day, would consume only a few minutes per day, but can add up to hours of training over time") and asked: "can you change the video to show what I was talking about but please keep the action length same as the title". The scene used to outline the period, the two halves of the month and Anna F's total, 0.45 s apart, whatever the line said.

- **Three beats on Anna F's row of the Timeline, one for each part of the line:** her lessons on three days outlined one after the other (09/01: 2, 09/03: 1, 09/08: 1: `ADD_DAYS`); a blue tag over each of those days, what its lessons take ("≈ 3 min", "≈ 1.5 min": a lesson is the mission's own Estimated Time, 01:23); then the whole month's row and her total (20) outlined and a bigger tag over the row that counts up: "20 lessons a month ≈ 5.5 hours a year".
- **Each beat starts as its part is said, the last ends on his last word.** `clauseStarts(line)` gives where the line's parts start (a part ends at a comma or a full stop; the same letter count as the words turning white, `saidOf`); the three beats take the line's own seconds (`own`), so `FIT` plays them at their own speed. With the saved line: he says "Scheduling" at 55.60 s, "would" at 58.36, "but" at 60.86 and ends at 63.28; the beats start at 55.85, 58.49, 60.87 and the count lands at 63.18. Retype the line and the beats move with its commas (two parts: the first is cut in two; one: thirds).
- **Where:** lib/remotion/coachingCut.mjs (`ADD_DAYS`, `LESSON_S`, `clauseStarts`, beats `perDay`, `minutes`, `hours`, `sum`, `addsEnd`, `dayMarks`, `dayTags`; `stateAt().web.tags`), components/remotion/CoachingCut.jsx (`Tags`, given to `CutFrame` as `over`; `.rc-co-tag`), components/sections/CoachingStage.jsx (a day's count in a person's group row says which day it is: `<person>-day-<n>`).
- **The tags are the film's, not the product's:** the Timeline shows counts, never minutes or hours, so what the line says about time is said by tags over it (in the empty row over her counts). The numbers follow from the film: 01:23 a lesson, 20 lessons a month.
- **Not changed:** the line, its voice, the film's length (78.2 s). The film told without the narrator has the same three beats in 3.6 s.
- **Doubts to look at:** the tags' size on the 38 px day columns (the three days were picked apart so they do not touch); "a year" for "over time".

## Automated Coaching, the second round of comments: real phones, one lesson a screen, the lesson heard (the user, 2026-11-19; checked as data in node, NOT looked at or played)

"read the comments again and fix based on them": nine pins on the narrator's variation, most of them new, two of the first three retyped. This REPLACES the tall panel with lessons unfolding under their rows and the quiz popping at its right (the section "Automated Coaching, from its comments" above): the user had picked "Inside the phone", saw it, and asked for the real software's way.

| comment | what the film does now |
| --- | --- |
| "fix the phones proportions of the phone to be more realistic" / "make the phones vertically and horizontally wider more realistic to real iphones with realistic edges" / "same as first scene, always keep phones same proportions with edges" | every phone is the product's own phone (`PhoneShell`: 401 x 838, bezel, side buttons, island) drawn at its own size and scaled by the film (`Device`, `DEVICE`); the three of the first scene are bigger (289 x 603, were 258 x 539); the mission is opened INSIDE Anna F's phone, which the camera goes to (it grows to 401 x 838 and comes to the left as the words of "assigned" go) |
| "single element per screen, video, text, quiz, basically the mission should have claim down instead of close, then click on it and show video with realistic to real software with up and down arrow, and slide down to go to audio then quiz" | the mission opens as the real software shows a Media mission (the markup and classes of components/MediaTraining.jsx): its page of lessons with **Claim**; the cursor presses Claim, the screen slides down to "1/3 Video" (header: count, kind, up and down arrows; the video; the play bar); the down arrow slides to "2/3 Audio", then to "3/3 Quiz". Nothing pops beside the phone |
| "press button and play audio instead of what's on the right, just remove what's on the right for this, so do not say Those who prefer not to read ... say "Store heavy..." with a female voice" | the sentence about podcasts is gone. On the narrator's last word of "audio" the cursor presses the lesson's play and the lesson is heard to its end, 7.8 s, a woman's voice (ElevenLabs "Sarah"), the bar running in real time, nothing at the phone's right |
| "press in translation and then click on play audio using finger cursor in spanish for like 1 second same female voice as before" | the cursor presses translate as the narrator gets to "an instant translation", then, on his last word, play: the Spanish is heard for 1.4 s (fading), the same voice |
| "highlight with an underline on both date and the lesson instead of rectangles on each lesson" / "same ... underline" | on the Timeline a lesson on a day is a yellow underline under its date and one under its count (a mark of `kind: 'under'`, CutParts `Marks`), in "adds up", "repeated" and "emphasis" |
| "make sexual harassament the 2. not 3. and let it have the same schedule as ticj shelving now and highlight them like 4-5 times a month. for stock shelving keep it 2 times" | Ben R's lessons in the film (`BEN`; `CoachingStage` takes `state.lessons`, the board's slides keep the section's): 1. Knife Safety (5 times), 2. Sexual Harassment (09/05, 12, 19, 26), 3. Stock Shelving (09/10, 09/24). "Repeated": Stock Shelving's two, then Sexual Harassment's four one after the other. "Emphasis": the HR lesson's name, the safety lesson's, then their days |
| "add conclusion: Taskmaverick ensures learning, without burdening teams, or disrupting their work — same style as the first title" | the picture goes and the closing title is typed in the middle (`ClosingTitle`, a sentence marked `closing`: id `closing`, retyped and voiced like any other; its narrator's voice is made, 4.65 s) |

- **The words** are at the big phone's right from "seconds" to "quiz" (`beside`, level with what they are about), in the band for the three phones and the Timeline. The old "conclusion" sentence is the scene the user retyped it into ("Strategic Emphasis"); its id is unchanged, so its words and voice are kept.
- **Timing by the narrator's line** (`paceOf`, `clauseStarts`): "audio", "translated", "adds", "repeated" and "emphasis" take their line's own seconds, so they play at their own speed and end on his last word; a click is placed where its part of the line is said. The lesson's audio is in the gap after its sentence, which is played at the film's own speed, so its bar and its sound are in real seconds.
- **Made:** `node scripts/generate-lesson-audio.mjs` (public/tts/lessons/storage-rules-en.mp3 7.785 s, -es.mp3 11.312 s, lib/remotion/lessonAudio.mjs; copied to the videos project); `npm run gen:voice -- --video automated-coaching-v2 --layout narrator` (only `closing` was missing). The narrator's film is 88.1 s.
- **Where:** lib/remotion/coachingCut.mjs (rewritten: `PHONE`, `BIG`, `HEAR`, `BEN`, `CLOSING_WORDS`, `paceOf`, `under`, `lessonAudio`), components/remotion/CoachingCut.jsx; shared: components/remotion/SectionParts.jsx (`Device`, `LessonMission`, `LessonAudio`; `.rc-sp-device`, `.rc-sp-detail`, `.rc-sp-strip`), components/remotion/CutParts.jsx (`Marks`' underline, `ClosingTitle`), lib/remotion/sectionCore.mjs (`DEVICE`), components/OpenedMission.jsx (`training`: the caller's own pages in place of MediaTraining), components/sections/CoachingStage.jsx (`state.lessons`, `name-<key>`).
- **Left unused by this:** `MediaInline`, and `MediaMission`'s `height` / `open` / `bodies` (the first round's lessons under their rows).
- **Not done:** the nine comments are still open (nothing was played); the row ac-v2 on All storyboards is not made again; the film told without the narrator has no voice for `repeated`, `conclusion`, `closing` (`npm run gen:voice -- --video automated-coaching-v2 --layout plain`).
- **Doubts to look at:** the page of lessons and the lessons' screens are the product's CSS at the phone's width, never seen by me; the quiz is a screen of my own in the viewer's frame (the product's Media lessons have no quiz); the video still plays for about 1.3 s, his line there being short; the phones of the first scene were already the product's phone, so "more realistic" was read as "bigger, and the same phone everywhere".

## Automated Coaching: the mission's screens drawn from the real software, the quiz in English (the user, 2026-11-19; checked as data in node, NOT looked at or played)

"passing a quiz should be in english not spanish, also the phone UI is not right, fix it", with four pictures of the product: the page of lessons with Claim, a text lesson ("1/2 Close Doors"), a quiz ("2/2 Quiz"), a video ("4/6 Preparation Video").

- **The screens are drawn from those pictures, with their own markup and CSS** (`LessonMission`, `.rc-lsn-*` in components/remotion/SectionParts.jsx / .css). The try before leaned on the site's shared mission styles (`.om-*`, `.mt-*` under `.mi-detail-inner`) through a `training` prop on `OpenedMission`; I could not see what that gave, and it was "not right". Now every size is said in the phone screen's px (the pictures are 632 px wide, the screen 383: a size there x 0.606), and no other stylesheet is counted on. `OpenedMission` is as it was (the `training` prop is gone).
  - the header: a round Back, "Mission Details", the language as a blue square, a round button (X on the page of lessons, the list of lessons on a lesson);
  - the page of lessons: the summary (logo + Media, the timers, the folder and its category, the title, the place, the date at the right, a line, the description), then a white card with the lessons (number, name, a tag of its kind's color with its length), "Estimated Time ~" and its box, and Claim at the card's bottom;
  - a lesson: a white card filling the screen, its header (the count over its name, the up and down arrows in their cells), a text set left in the middle of the screen's height or a video seen whole, the play bar (play in its cell, the track with its ringed knob, the time left); two or three dots at the right;
  - a quiz: its numbered question, "*select multiple options", its options with square boxes, and Submit & Close across the card's bottom, gray until it is answered, then blue.
- **The quiz is in English:** as the Spanish stops, the cursor (it has stayed) presses the language button again (`B.back`), the mission is English again, and only then does the quiz's sentence start.
- **The lesson's numbers:** the video 00:45, the text 00:08 (its audio), the quiz 00:10, Estimated Time 01:03; so "adds up" says "≈ 2 min", "≈ 1 min" and "≈ 4.2 hours a year".
- **Kept from the project's rules, though the pictures differ:** the Timer's pill is green and runs (gray at 00:00:00 in the picture); the Execution timer shows once claimed.
- **Mine, not the product's:** the quiz's question ("1. How is stock stored on the shelves?") and the mission's description (the picture's sentence, "watch or listen"). The lessons' names are in each lesson's header ("1/3 Shelving Standards"), as the pictures have them, not their kind.
- The narrator's film is 88.3 s. Nothing else changed. Still not seen by me; the comments are still open; the row ac-v2 is not made again.
- **The phone has the iPhone 17's shape, a metal edge and glass (the user, a moment later, with a picture of one held in a hand: "if you can make the phone proportions like this it will be good, the iphone 17 proportions, with realistic edges, and if possible a glass effect on top of screen").** The iPhone 17 is 71.5 x 149.6 mm, 0.478 wide for 1 tall; the body is 401 x 838 (0.4785), which the product's phone already was, so its shape stays. What is new, all said in `.rc-sp-device` (SectionParts.css) so that no other stylesheet decides the phone's look: a thin brushed-metal edge round the body (`::before`), the black bezel 9 px all round, the island a bigger pill (122 x 35), slimmer side buttons, and the glass over the screen (`::after`: a soft sheen from the top left, a fainter one at the bottom right, a bright hairline on the rim; over everything on the screen, under the cursor). Every phone of the film has it (the three of the first scene and the big one).
- **The lessons' screens were EMPTY (the user's picture, the same evening: the header, the dots and a blank screen at "Hear or read text", the words at the picture's top with their label across a line of the script; and three "EncodingError: The source image cannot be decoded" in the console).** Read from the picture, not seen by me:
  - THE CAUSE WAS A CLASS NAME (found after a second picture, "still"): the screens' classes were `.rc-lsn-*`, which is Live Monitoring's film's prefix, and its `.rc-lm-page { position:absolute; inset:0 }` (components/remotion/MonitoringCut.css; every film's stylesheet is on the All videos page at once) put all the screens on top of each other at the strip's top, so the strip carried them out of sight. They are `.rc-lsn-*` now. (My first reading, percent heights that did not resolve, was wrong; the screens kept the px sizes it gave them: 722 a screen, 705 a lesson's card, the strip moved by px, `LM_SCREEN`.) **Before naming a class in a film, grep components/ for it.**
  - the words were at the top because what they follow (the play bar) was up there with the lessons; "audio" now stands level with the lesson, not its bar.
  - beside the art the blue label is over the narrator's lines, and a line that has been read rolled up across it: the lines' box is cut at its top there (`.rc-band.is-beside .rc-lines.is-said`, CutParts.css; every film with words beside its art).
  - the three images were the lessons' tag icons (/mission-icons/*.svg through Remotion's `Img`): they are drawn inline now (`TagIcon`).
- **The phone, again (the user sent the same request and picture once more, having seen it):** the proportions were right already (0.4785 for the iPhone 17's 0.478), but the glass was a white sheen, which cannot show on the product's white screens, and the metal edge was a hairline. Now the edge is 5 px of polished metal with highlights, and the glass is made to read on white: two faintly blue reflection bands from the top left, a soft shade towards the bottom right and round the rim, a bright hairline along the top (`.rc-sp-device > .ph-phone::before` / `::after`).
- **The phone, settled (the user, three messages: "remove that glass effect, and make it more the proportions I sent where it's a bit wider", "it's wider and less rounded", "the UI inside the phone look small compared to the scene with phones having missions keep same size"):**
  - NO GLASS over the screen (the `::after` is gone); the 5 px metal edge stays.
  - A bit wider: the body is 401 x 800 (was 838), 0.50 wide for 1 tall; `DEVICE.h` in lib/remotion/sectionCore.mjs is the one number (the stylesheet takes it as `--rc-dev-h`, the mission's screens are sized from it). The big phone is still 838 px tall on the picture, so it is 420 wide (was 401); the three of the first scene are 305 x 608.
  - Less round: the body's corners 52 px (were 62), the screen's 43 (were 53).
  - The mission's screens are AS BIG AS THE BOARD'S UI: they are laid out 290 px wide at the sizes read off the pictures and seen 1.32 times that (`LSN`, `LSN_K`, `.rc-lsn-in`), which makes their header 58 px, the board's own header's height. They were drawn at 0.606 of the pictures straight onto the 383 px screen, about a quarter smaller than the board beside them in the same phone.
- **The underlines, again (the user, with a close picture of them: "fix the highlight under the number to keep same space like main line and fix it to look better"; then "do not highlight stock shelving. and highlight from left to right one by one"):**
  - they were drawn along the bottom edge INSIDE their target's box, so the one under a date lay across its day's name and the one under a count touched the number. They are now UNDER the box, 2 px lower, the same gap whatever the text (`UNDER_GAP`), centered, the same width under a date and under its count (the cell less 5 px a side). A target that is a whole row keeps its line inside (`inside`: Anna F's month).
  - the look: a 4 px bar of the outlines' yellow with a soft shadow of its own color; the dark line round it and the wide glow are gone.
  - Stock Shelving is not underlined any more (neither its name nor its two days): it is only there beside Sexual Harassment, twice in the month.
  - one by one, from left to right: Sexual Harassment's four days in "repeated" (as before); in "emphasis" the days of the HR and the safety lessons are merged and come in the order of the month (09/02, 09/05, 09/09 ...), where Sexual Harassment's four came at once. Each line is drawn from its left to its right.

## Automated Coaching's Variation 4: the camera zooms in and out on the dashboard (the user, 2026-11-19; checked as data in node, NOT looked at or played)

"add another variation that has zooming in and out in the dashboard." Variation 4 (`v4`, the look `remotion-narrator-zoom`, the layout 'narrator-zoom'; it plays, Variation 3 is untouched and keeps its nine comments) is the narrator's film: the same words, the same voice (the audio of `AC-Cut-Narrator`, nothing to make), the same 88.3 s, scene for scene. Only the web Timeline differs: the page is no longer shown whole all the time.

| when (s) | the camera |
| --- | --- |
| 54.2 to 56.7 | in (1.5 x) on the two days two lessons fall on, slowly, as the narrator talks |
| 59.3 | across to Anna F's first days (1.85 x): her total, the dates, her counts, the tags of minutes |
| 64.9 | OUT to the whole month for "hours of training over time" |
| 70.8 | in (1.75 x) on Sexual Harassment's name and its first day, once Ben R is open |
| 71.6 to 73.0 | a glide along its row, left to right, with its four days |
| 73.3 | OUT: the four of them on the whole page |
| 77.3 | in (1.9 x) on the lessons' names, for "HR or safety" |
| 79.2 | OUT as their days start: the nine of them come one by one across the whole month |

- **How:** the plan has camera keys (`cams`: {t, dur, shot, lin}; a shot is {z, on: [selectors]}; `camAt(t)` -> {a, b, p}, in `stateAt().web.cam`), only in this layout. `Zoomed` (components/remotion/CoachingCut.jsx) holds the page in a window of its own size (1600 x 744), each frame puts it back at its own size, measures what the two shots name, and draws it bigger and moved between the two, never past the page's edges. The outlines, the underlines, the tags and the cursor are measured on the picture afterwards, so they go with the page. In "repeated" the days end one move earlier than in Variation 3, to leave the way out inside the narrator's line.
- **A layout named 'narrator-...' is a narrator's film** (`narratorLike`, lib/remotion/cutCore.mjs `voiceOf`): the same script, the same voice, its audio under the same key. The page already asks the plan (`plan.narrated`), not the layout's name, for the script box and the Titles tab.
- **Registered:** `LOOKS['remotion-narrator-zoom']` (lib/storyboardVariations.mjs), `CUTS['automated-coaching-v2'].layouts['narrator-zoom']` (lib/remotion/cuts.mjs), `VOICED_BOARDS` (lib/remotion/cutTitles.mjs), the videos project (`AC-Cut-Narrator-Zoom`, `npm run render:ac-cut-narrator-zoom`), and `variation-add remotion-narrator-zoom "Variation 4 · Narrator, zooming dashboard" --video automated-coaching-v2`.
- **To go back:** `node scripts/storyboard.mjs variation-use v3 --video automated-coaching-v2`, or the Variations dropdown on All videos.
- **Doubts to look at:** how big each zoom is and where it lands (the shots are centered on what they name, measured, never seen by me); the first one is slow because that scene is played slowly under his line; whether the tags of minutes sit well at 1.85 x.
- **The lesson's voice, steadier, and the Spanish for 2 s (the user, 2026-11-19: "change the ai female voice to being more serious less creative in both variations when reading both languages, also for spanish make it last of 2 seconds"):** the same voice (ElevenLabs "Sarah"), read with stability 0.85 (was 0.5), no style exaggeration, similarity 0.8 (`SETTINGS` in scripts/generate-lesson-audio.mjs; a clip is made again when they change). Both clips were made again: English 7.81 s, Spanish 10.66 s. The Spanish is heard for 2 s (`HEAR.es.play`, was 1.4). Variations 3 and 4 play the same two clips, so both have it; the film is 88.9 s. The files keep their names, so a browser that has the old ones needs a hard reload to play the new.

## Reactive Training: the phone, as in Automated Coaching's film (the user, 2026-11-19; checked as data in node, NOT looked at or played)

"change the phone same way in reactive training." What Automated Coaching's comments settled about the phone is done in Reactive Training's film (`RT-Cut`, both tellings; the sentences, the labels and the narrator's lines are unchanged, so no voice was made; the narrator's film is 39.0 s):

- **The audit and the survey are each inside the product's phone** (`Device` round a `PhoneShell`, the section's panel as its `overlay` in a `.rc-sp-inphone` box): the same phone (401 x 800, a bit wider than the preview's, its corners less round, a metal edge, no glass), as tall as the picture allows (420 x 838), at the left from the start. They were bare panels in the picture's middle that glided left. The panel is made as wide as the phone's screen and as tall as what is left under the status bar (`INSIDE`; `AuditPanel` / `SurveyPanel` take `place.height`).
- **The words are at the phone's right**, never in a band under it (`beside`, `WORDS_AT`; `told.shadeAt = () => 0`): over the lessons' cards in scenes 1 to 3 (the cards never go higher than `TREE.floor`), level with the lesson in scenes 4 and 5 and for the closing words.
- **The lesson opens inside Dan K's phone**, over the survey, and is paged as the real software pages a Media mission (`LessonMission`, the screens drawn from the user's pictures): the cursor presses the lesson's card (the card and its arrow go), Mission Details with its two lessons and Claim; the cursor presses Claim, the screen slides down to "1/2 How To Inform Management" (its text is the written notice: outlined), then the down arrow to "2/2 Quiz" (a question, "*select multiple options", the three statements as options, Submit & Close gray until answered). The two viewers that popped at the mission's right, and the separate layer the opened lesson had, are gone.
- **Still measured from the picture:** where each Fail is and how far the audit's window is scrolled, so each card and its arrow stand at the answer that triggered them. In the taller phone the whole audit may be seen without scrolling: the scroll of scene 2 is then nothing (`toBottom` is kept at 0 or more).
- **Where:** lib/remotion/reactiveCut.mjs (`PHONE`, `INSIDE`, `TREE`, `WORDS_AT`, `LESSON`, `missionAt`), components/remotion/ReactiveCut.jsx; components/sections/ReactiveStage.jsx (`place.height`), SectionParts (`.rc-sp-inphone`, the text's target `lesson-<id>-text`).
- **Mine, not the product's:** the quiz's question ("1. How do you inform management?"), the lesson's length for its quiz (00:10, Estimated Time 00:50), the mission's description.
- **Not done:** the row rt-v2 on All storyboards is not made again (`npm run gen:storyboards -- --only rt-v2`, the site running). The lesson's text is not heard here (Automated Coaching's is): nobody asked.
- **Doubts to look at:** the panels' look inside the phone's screen (their own rounded corners, their header under the status bar); where the first card stands against the words over it; the survey's Close button with a taller panel.

## Dynamic Testing: the phone, as in Reactive Training's film (the user, 2026-11-20; checked as data in node, NOT looked at or played)

"dynamic testing fix the mobile there too." What Reactive Training's film got on 2026-11-19 is done in Dynamic Testing's (`DT-Cut`, both tellings; the sentences, the labels and the narrator's lines are unchanged, so no voice was made; 35.0 s, the narrator's 32.8 s):

- **The test is inside the product's phone** (`Device` round a `PhoneShell`, the test's panel as its `overlay` in a `.rc-sp-inphone` box): Anna F's, the same phone (401 x 800, its metal edge, no glass), as tall as the picture allows (420 x 838), at the left from the start. It was a bare 360 x 690 panel in the picture's middle that glided to the left at the first answer; that glide is gone, so the first lesson pops 0.3 s after the answer. The panel is as wide as the phone's screen and as tall as what is left under the status bar (about 684 px of its own: its three questions were laid out for 690).
- **The words are at the phone's right** in scenes 1 to 3 (`beside`, `WORDS_AT`: over the lessons' cards, their left edge the cards'), not in a band under the phone. **The band comes back with the camera's pan**: the people and the closing words have no phone, so their words are in the band as before and the people stand where they stood (`told.shadeAt`: the shade comes in once the phone has faded).
- **The lessons' cards** are 1.3 times the board's (were 1.2), 120 px at the phone's right, each level with the ANSWER that raised it: the picture measures where the three answers are once the test is open (`Art` in TestingCut.jsx) and `placesOf` puts the cards there (never higher than `TREE.floor`, the words being over them); before the first measure they are about level with the questions (`LEVEL`). The arrows start at the phone's metal edge (`Links`), "No Training Needed" is level with the third answer.
- **The phone's one size is sectionCore's now:** `BIG_PHONE` and `IN_PHONE` (lib/remotion/sectionCore.mjs). Reactive Training's `PHONE` / `INSIDE` are those two, the same numbers (its film is still 39.0 s with the narrator).
- **Where:** lib/remotion/testingCut.mjs (`PHONE`, `INSIDE`, `TREE`, `LEVEL`, `placesOf`, `WORDS_AT`), components/remotion/TestingCut.jsx (`Art`, `Links`, `TestPanel`).
- **Not done:** the row dt-v2 on All storyboards is not made again (`npm run gen:storyboards -- --only dt-v2`, the site running).
- **Doubts to look at:** whether the third question's answers are whole in the 684 px panel; the test's rounded panel and its header under the phone's status bar; the first card against the words over it; the band's shade coming in while the phone goes off.

## Reactive Training: the words down right of the phone (the user, 2026-11-20; checked as data in node, NOT looked at or played)

"in reactive training put the titles down right of the phone in all phone scenes and make sure it doesn't overlap with missions, unless the right side is empty then center it." Both tellings of `RT-Cut`; no sentence, label or narrator's line changed, the film's length is the same (43.0 s, 39.0 s with the narrator).

| scene | at the phone's right | the words |
| --- | --- | --- |
| 1 audit, 2 again | the lessons' cards | down right of the phone, the cards over them |
| 3 survey | its lesson's card | down right |
| 4 notice | the card until the cursor opens it, then nothing | down right, then up to the middle as the card goes |
| 5 quiz, the closing words | nothing | the middle of the picture's height |

- **Down right:** the block's BOTTOM is at y 866 (the phone's is 869), whatever its lines: it is put by its own measured height (`WORDS_AT.bottom`). Its left edge is still the cards' (x 853).
- **No overlap with the missions:** a card never goes lower than `TREE.cap` (its bottom at y 696 at the lowest: 20 px over the 150 px the words take), and may go as high as y 40 now that no words are over it (`TREE.floor`, was 196). A card kept up from its answer's level has a bend in its arrow.
- **Scene 4:** the words come in down right while the survey's lesson card is still there; the cursor presses the card, it fades (0.4 s), and from 0.24 s after the press the words go up to the middle in one move (`riseAt`). The card is gone before they get near where it was.
- **They follow nothing** (scenes 4 and 5 followed the lesson's screen before).
- **How:** a cut says where its words beside the art stand by the clock: `cut.besideAt(c, t)` -> null, or `{bottom, y, p}` (the block's bottom at `bottom`; its middle at `y`; both: the way `p` from the first to the second). `BesideBand` in components/remotion/CutParts.jsx reads it; no other film says it, so nothing else moved. lib/remotion/reactiveCut.mjs: `down()`, `middle()`, `told.besideAt`, `WORDS_AT`, `TREE`.
- **Mine, not asked:** in scenes 1 and 3 the words are down from the first word, though the card pops a moment later (the right side is empty until then): moving them as a card pops looked worse on paper than standing still.
- **Not done:** Dynamic Testing's words are still over its cards (the user named Reactive Training only). The row rt-v2 on All storyboards is not made again.
- **Doubts to look at:** the gap between the lowest card and the words in scene 2; the bend of the second arrow if its card is kept up; the words' rise in scene 4.

## Reactive Training: the lessons' cards fill the room over the words (the user, 2026-11-20; checked as data in node, NOT looked at or played)

"here push up the mission and second one put mission up more, basically fill up spaces" (two pictures: the audit with its two lessons low beside their Fails, the survey with its lesson level with Stressful; over them the right side was empty). This replaces "No overlap with the missions" of the section above (`TREE.cap`, `TREE.floor` are gone).

- **The room:** at the phone's right, from the phone's top (y 31) down to 20 px over the words (y 696).
- **The audit's two cards** are in the middle of that room as one group: Workplace Safety at y 183, Fire Safety under it at y 377 (it ends at y 545; the words start at y 716). They were at about y 340 and y 528. The first is there from the start, the second pops under it.
- **The survey's card** is in the middle of the room by itself: y 280 to 448 (it was level with Stressful, about y 475).
- **The arrows** still start at the answer that raised the card and now go up to it with a bend; a card is no longer level with its answer.
- **How:** `TREE.pair`, `TREE.one`, `TREE.top`, `TREE.bottom` in lib/remotion/reactiveCut.mjs; components/remotion/ReactiveCut.jsx reads them (it measured the answers' levels before; it still measures where an arrow starts). Seconds unchanged (43.0 s, 39.0 s with the narrator).
- **Doubts to look at:** the first card standing high by itself in scene 1, before the second pops; the two arrows' bends beside each other; scene 4, where the words rise to the middle as the survey's card (now higher) fades.

## Reactive Training: the audit scrolls up from the beginning, the first arrow is straight (the user, 2026-11-20; checked as data in node, NOT looked at or played)

"here scroll up more to show a straight line on the first mission arrow, and make sure it scrolls up from the begining" (a picture of scene 2: the audit scrolled a little, the two lessons at the phone's right, both arrows going up to them with a bend). This changes the two sections round this one: when the scroll is, and where the audit's two cards stand.

| | before | now |
| --- | --- | --- |
| the scroll | scene 2, down to the extinguishers (just far enough to see them) | scene 1, once the first sentence is written, up to the door hinges: question 2 at the top of the window |
| what goes up with the page | the audit's own card | the audit's own card and question 1 (Walkways, a Pass) |
| the first lesson | the middle of the room over the words (y 183), its arrow bent | level with the door hinges' Fail, as the picture measures it (about y 139 by my estimate): a straight arrow |
| the second lesson | under the first (y 377) | right under the first (about y 333), its arrow still coming up from the extinguishers with a bend |
| scene 2 | scroll, then Fail on the extinguishers | Fail on the extinguishers at once: they are in view since scene 1 |

- **Why the second arrow still bends:** the two Fails are about 360 px apart (the photo of the hinge is between them) and the two cards are 194 px apart. Level with both, the second card would sit right over the words, which is what "push up the mission" took away.
- **Nothing moves once a card is there:** the scroll is over before the first Fail is pressed, so the cards and the first arrow never move.
- **How:** `B.scroll`, `AUDIT_SCROLL` ('cp-hinges') in lib/remotion/reactiveCut.mjs; `c1` in `Tree`, components/remotion/ReactiveCut.jsx (the first card's middle = the measured Fail, kept inside the room); the scroll itself is the shared `PanelScroll` of components/remotion/SectionParts.jsx (this film's own `ScrollMix` is gone: the same thing). `TREE.pair` is where the pair is before the first measure.
- **Seconds:** 43.4 s (it was 43.0), 30.3 s with the narrator.
- **Doubts to look at:** how high the pair ends up (it depends on where the Fail really is after the scroll); the second arrow's bend; the audit's name gone from the phone from scene 1 on (only "Mission Details" says what it is).

## Reactive Training: the mission's card scrolls up with the audit (the user, 2026-11-20; written, NOT tested or played)

"when I scroll up in mission in reactive training, the mission itself should go up too and show only what's under, instead of things falling under mission name, claimed by etc.." (with a picture of the audit in the phone, its summary card circled).

- **Before:** as the audit's window went down to the extinguishers (scene 2), the summary card (Audit, the timers, Kitchen Safety Audit, Anna F, the date) stayed pinned under the "Mission Details" bar and the checkpoints slid under it.
- **Now:** nothing is pinned but the "Mission Details" bar and the Close button. The summary card goes up with the page and out under the bar; what is left in the window is only what is under it.
- **How:** `ScrollMix` in components/remotion/ReactiveCut.jsx no longer moves the summary back (`chip.style.transform = 'none'`, no shadow). The scroll's length is the same (`cp-extinguishers@bottom`: just far enough to see that checkpoint whole), so the cards, the arrows and the seconds did not change; an arrow out of a Fail still starts no higher than the window's top (`wTop`: the lower of the window's top and the card's bottom, which now goes up with it).
- **Only this film.** The panel itself (components/sections/trainingParts.jsx `Panel`) still pins the card: the section's slides and the other films are as they were. The row rt-v2 on All storyboards is not made again.

## Dynamic Testing: the words down right of the phone, the cards up (the user, 2026-11-20; checked as data in node, NOT looked at or played)

"same thing for dynamic testing, where the title is in the bottom right corner, missions go up scrolling same as the previous video." Both tellings of `DT-Cut`; no sentence, label or narrator's line changed, the seconds are the same (35.0 s, 32.8 s with the narrator).

- **The words** of scenes 1 to 3 (the phone is there) stand DOWN RIGHT of the phone: the block's bottom at y 866 (the phone's is 869), put by its own measured height, its left edge the cards' (x 853). They were over the cards, at y 100. From the camera's pan on (the people, the closing words) they are in the band, as before.
- **The test scrolls up, and every arrow is straight** (the user, the same day, of a picture of the first try: "this is so hard to understand, scroll up to be a straight arrow, mission can go up like in previous video"). The first try had put the cards in the middle of the room over the words, away from their answers, with no scroll: three arrows going up with bends, their upright parts on one line. Now:
  - once the first sentence is written, the test's page goes up until question 1 is at the top of its window (about 149 px of the picture), and **its own card (Test, the timers, Food Safety Test, Anna F) goes up with the page**, out under the "Mission Details" bar, as the audit's does in Reactive Training;
  - then the cursor answers, and each lesson pops **level with the answer that raised it**: Storing Raw Meat at about y 149, Hot Holding Temperatures at about y 397, "No Training Needed" at about y 674 (the answers are at about 233, 481 and 674 after the scroll; the real places are measured by the picture). Three straight arrows, none crossing another, all over the words (which start at y 716).
- **How:** `SCROLL`, `B.scroll`, `LEVEL`, `placesOf(q)`, `TREE.top` / `TREE.bottom`, `WORDS_AT.bottom`, `told.besideAt` in lib/remotion/testingCut.mjs; `Art` in components/remotion/TestingCut.jsx measures the answers and places the cards; the scroll is `PanelScroll` in components/remotion/SectionParts.jsx (shared: put it after a panel in its `.rc-sp-inphone` box; Reactive Training's own `ScrollMix` is the same thing, written first). A card is never over the phone's top, "No Training Needed" never in the words' room: only then has an arrow a bend.
- **Seconds:** the film told without the narrator is 0.9 s longer (35.8 s: the scroll); the narrator's is the same (32.8 s: its scenes take his lines' time). The row dt-v2 on All storyboards is not made again.
- **Doubts to look at:** the gap between "No Training Needed" and the words (about 30 px by my estimate: the answers' places are read off a picture, the film measures the real ones); question 1 right under the "Mission Details" bar after the scroll.
- **The wrong answers are in Reactive Training's Fail color** (the user, the same day: "change purple to same color in reactive training"; written, NOT looked at): questions 1 and 2, once answered, are pink with the red mark (`#fbeaf0`, `#e3a2b9`, `#bd1f59`: the product's negative answer), no glow; they were purple (`#f0e9ff`, `#7b3cf0`). components/remotion/TestingCut.css. The arrows stay purple, as Reactive Training's are; question 3 keeps the blue.

## Automated Coaching: the Timeline is the product's own (the user, 2026-11-20; written, NOT looked at or played)

"chnage the timeline dashboard in automated coaching to have just a number for each day, also fix the UI to be exactly same, like that gray line above name position etc.. the vertical height of everything should match what I sent, also fix the weight of the blue highlight rectangle to match what I sent", with two pictures of the product (Overview, Personal Board, Timeline: 31D and 7D, 2000 px wide, fonts of 13 px as ours). The 31D picture was measured (cropped, its pixels sampled) and the page follows it a px for a px.

| what | the product | ours before | now |
| --- | --- | --- | --- |
| top bar | 42 | 48 | 42 |
| boards' tabs | 38 | 44 | 38 |
| toolbar | 46 | 52 | 46 |
| table header | 36: a gray line, 33, the 2 px blue line | 46, no gray line | 36, with the gray line |
| a row | 37 | 38 | 37 |
| the blue rectangle (Overview, Timeline, 31D) | 2 px, 26 to 27 tall, corners 6 | 1.5 px, 28 to 29 tall | 2 px, 26 to 27 tall |
| a day in the header | its number, underlined | the date over the day's name | its number, underlined |
| a day with nothing | a small ring | a small 0 | a small ring |
| hours and dates buttons | 28 tall, a darker gray border | 29, light | 28, darker |
| the position's tag | 16 tall | 19.5 | 16.5 |

- **Widths:** Name 352, Positions 132, a day 36: the product's proportions (441, 175 and 44.6 of 2000) on our 1600 px page, so the table goes from edge to edge (it stopped 62 px short). The pages of the top bar are 33 px apart and start at x 255, the boards' tabs 15 px apart, the toolbar's tools 23 px apart.
- **Where:** `.sec-co-tl` in components/sections/automated-coaching.css (every number, with what it was), and `NAME`, `POS`, `COL`, `HEAD`, `ROW`, `d.num` in components/sections/CoachingStage.jsx (the same numbers: the parts the film outlines are placed with them). Only this page: Precision Planning's and the other sections' pages keep their sizes.
- **The film:** its plan did not change. Its outlines, yellow underlines, tags, cursor and camera are measured from the page each frame, so they follow the new sizes; an underline under a day is 26 px wide (was 28). Both the narrator's film and the zooming one draw this page.
- **Not matched:** the tree's lines and the toggles' places (5 px to the left of the product's), the scrollbars, the account's initials, the product's 76 lessons. The 7D picture's header (a day's name over six hours) is not drawn: the film shows 31 days.
- **Not done:** the row ac-v2 on All storyboards and the section board's own slides are not made again.
- **Doubts to look at:** whether the top bar's eleven pages and the account fit the 1600 px (the product's is 2000 wide); the ring's size; the blue rectangles' height against their words.

## Automated Coaching: the yellow on the bottom line (the user, 2026-11-20; written, NOT looked at or played)

"can that yellow be on the bottom line exactly", with a picture of the Timeline in the film: the yellow line under the date "1" stood between the number and the header's blue line, the one under its count "2" between the number and its row's line; both lines marked in red.

- **Why it was there:** an underline was put 2 px under its target's own box, and a day's cell is only as tall as its number (the strip of days centers its cells), so the line was right under the number, some 10 px over the row's line.
- **Now:** every underline of the Timeline lies ON the bottom border of the row its target is in: centered on that border and never thinner than it (4 px on the 1 px line of a row, 4 px on the 2 px blue line of the header; a page seen bigger by the camera has a thicker border, the yellow follows). Its width is still its target's (a day's cell less 5 px a side). That is the dates and the counts of the picture, and also a lesson's name, a total and a whole row, so that every yellow line of the table is on a line of the table.
- **How:** a mark of `kind: 'under'` can say `line: '<selector>'`: the target's nearest ancestor of that selector is the element whose bottom border the yellow lies on (`Marks` in components/remotion/CutParts.jsx, `data-line`). `under` in lib/remotion/coachingCut.mjs says `.sec-pl-row`. No other film says it.
- **Also, seen on the same picture:** the lines between the days were short ticks; the product's run the whole height of a row. They are drawn on the strip of days now (`repeating-linear-gradient`, `.sec-co-tl` in components/sections/automated-coaching.css); a cell keeps its own box, so the film's tags and cursor stand where they stood.
- **Not done:** the row ac-v2 on All storyboards is not made again.
- **Doubts to look at:** the yellow over the blue line hides it for the width of a day; the underline under a lesson's name is now some 10 px under the name, on the row's line.

## Reactive Training: written as Automated Coaching is (the user, 2026-11-20; both voices made, checked as data in node, NOT looked at or played)

"in terms of how automated coaching is written, how the title is written and how narrator narrates, please change reactive training to be exactly the same way, just like one person wrote them both."

Automated Coaching's words are the user's own: every label, the title and every narrator's line were retyped on the page (content/storyboard/automated-coaching-v2.json, `cuts['AC-Cut'].words`). Reactive Training's were still the first draft's, a casual voice talking to the viewer. What that hand does, and what Reactive Training does now:

| | Automated Coaching (the user's) | Reactive Training before | Reactive Training now |
| --- | --- | --- | --- |
| the title | Teams Should Be Trained Efficiently / Without Disrupting Their Work | Micro-Trainings Can Be Automated / In Reaction To Events | Training Should Be Automated / In Reaction To Workplace Events |
| how it comes | there from the first frame, every word underlined in yellow as the narrator gets to it | typed word by word, no yellow | the same as Automated Coaching's |
| the narrator on the title | reads the title as written | "People don't need a training day. Training can simply react to what happens." | reads the title as written |
| the narrator on a scene | one plain sentence, third person, what the software can do ("Passing a Quiz can be required after any micro-lesson, in order to confirm learning") | "Say an audit item fails. Right there, a lesson on exactly that is assigned." | "When an audit item fails, a corrective micro-lesson can be automatically assigned to the person responsible" |
| a label | the benefit in two or three words (Automated Assignments, Confirm Learning) | the thing shown (Failed audit, Quiz) | the benefit (Automated Correction, Confirm Understanding) |
| the end | a closing title typed in the middle, never fading: "Taskmaverick ensures learning, without burdening teams, or disrupting their work." | closing words beside the phone, which faded | a closing title: "Taskmaverick improves performance, by automating corrective training, the moment it is needed." |

**The words now** (lib/remotion/reactiveCut.mjs: `TITLE_WORDS`, `SAYS`, `NARRATION`, `CLOSING_WORDS`):

| scene | label | the sentence (the film told without the narrator) | the narrator |
| --- | --- | --- | --- |
| title | | Training Should Be Automated / In Reaction To Workplace Events | Training Should Be Automated In Reaction To Workplace Events |
| audit | Automated Correction | A Failed Audit Item / Can Trigger A Lesson | When an audit item fails, a corrective micro-lesson can be automatically assigned to the person responsible |
| again | Targeted Lessons | Each Failure Can Trigger / A Different Lesson | Each failure can trigger a different micro-lesson, targeted at the exact standard that was missed |
| survey | Survey Triggers | Survey Answers Can / Trigger Training | Survey answers can also trigger training, so that a concern is addressed as soon as it is expressed |
| notice | Written Notice | A Text Lesson Serves / As A Written Notice | When a micro-lesson is in the form of a text, it dually serves as a written notice |
| quiz | Confirm Understanding | A Quiz Can Confirm / Receipt And Understanding | Passing a Quiz can be required after the lesson, in order to confirm receipt and understanding |
| closing title | | Taskmaverick Improves Performance / By Automating Corrective Training / The Moment It Is Needed | Taskmaverick improves performance, by automating corrective training, the moment it is needed. |

- **The closing title:** the sentence `conclusion` is marked `closing` and `stays` (CutParts `ClosingTitle`); the picture goes with the quiz's words (`B.artOut`), the title is typed in the middle as the narrator says it, and the film ends on it. Its id is unchanged, so its slides on All storyboards keep their notes.
- **The title:** `TITLE_WORDS.mark = {all: true, kind: 'underline'}`, `st.title.still = true`.
- **Lengths:** 43.2 s with the narrator (was 39.0), 46.3 s without (was 43.0). Each scene's action is still played in the time his line takes (`FIT`), so the longer lines slow the actions a little.
- **Voices:** made for both tellings (`npm run gen:voice -- --video reactive-training-v2` and `-- --layout plain --video reactive-training-v2`: 14 lines). The narrator's lines under the slides of the row rt-v2 were made again (`node scripts/storyboard-narration.mjs rt-v2`).
- **Not done:** the row rt-v2's pictures (the white words in each slide, the closing title's slide) are not made again (`npm run gen:storyboards -- --only rt-v2`, the site running).
- **Mine, to look at:** the words themselves. The title's "Workplace Events" (the narration's "Events"), the labels, and the closing title's three parts are written to the pattern, not given by the user: retype any of them on the page (the Titles tab, or the script box over the video) and its voice is made with Ctrl+Enter.
- **For the next films:** the casual second-person narration that Dynamic Testing, Live Monitoring, Automated Certification and the Operations films still have is the first draft's, not this hand.

### Simpler, and a shorter closing title (the user, the same day; voices made again, checked as data, NOT played)

Of the rewrite above: "still sounds too complicated that the previous video, it needs to be simpler", then "also conclusion is too long". The lines were in the right voice but twice as long as Automated Coaching's and full of heavy words ("corrective", "the person responsible", "targeted at the exact standard that was missed", "dually serves"). The rule now: ONE idea a line, about ten everyday words, one clause (two at most). **These replace the words of the table above:**

| scene | label | the narrator |
| --- | --- | --- |
| title | | Teams Should Be Trained Automatically When Something Goes Wrong |
| audit | Audit Lessons | A failed audit item can automatically trigger a micro-lesson |
| again | Every Failure | Each failure can trigger its own micro-lesson |
| survey | Survey Lessons | A survey answer can also trigger a micro-lesson |
| notice | Written Notice | A text lesson can also serve as a written notice |
| quiz | Confirm Understanding | Passing a Quiz can be required, in order to confirm understanding |
| closing title (two lines) | | Taskmaverick trains people, the moment they need it. |

- The title on screen: "Teams Should Be Trained Automatically / When Something Goes Wrong"; the closing title: "Taskmaverick Trains People / The Moment They Need It". The sentences of the film told without the narrator are unchanged.
- **Lengths:** 30.3 s with the narrator (was 43.2), 43.4 s without. A scene's action is played in the time its line takes, so the shorter lines play the actions faster: the audit at its own speed, the second fail 1.3 times, the survey, the notice and the quiz 1.5 to 1.8 times. If a scene feels rushed, its line is what to lengthen.
- Voices made again for both tellings; the script under the slides of the row rt-v2 made again.

## The next three Training films, written the same way (the user, 2026-11-20; all voices made, checked as data in node, NOT looked at or played)

"do the same for all three next videos", after Reactive Training had been rewritten in the hand of Automated Coaching's words and then made simpler. Dynamic Testing, Live Monitoring and Automated Certification, each: the title says what should be, is there from the first frame and is underlined in yellow word by word with the voice; the narrator reads the title as written, then one plain sentence a scene, in the third person, about ten everyday words; a label names the benefit; the film ends on a closing title of two lines, typed in the middle, that does not fade (it was closing words in the band, over the picture, which faded). The short sentences of each film told without the narrator are unchanged; only its title and closing title are new.

**Dynamic Testing** (lib/remotion/testingCut.mjs; 25.5 s with the narrator, was 32.8; 34.6 s without)

| scene | label | the narrator |
| --- | --- | --- |
| title |  | Teams Should Only Be Trained On What They Do Not Know |
| wrong | Wrong Answers | A wrong test answer can automatically trigger a micro-lesson |
| again | Every Mistake | Each wrong answer can trigger its own micro-lesson |
| right | Right Answers | A right answer triggers no training at all |
| levels | Personalized Training | Each person is only assigned the lessons they need |
| closing title |  | Taskmaverick fills knowledge gaps, without wasting time. |

**Live Monitoring** (lib/remotion/monitoringCut.mjs; 31.5 s with the narrator; 35.6 s without)

| scene | label | the narrator |
| --- | --- | --- |
| title |  | Training Should Be Monitored Live, From Anywhere |
| who | Live Progress | Managers can see who is training right now |
| pending | Pending Lessons | They can see which lessons have not been started |
| process | In Progress | Which lessons are in progress |
| completed | Completed Lessons | And which lessons have been completed |
| duration | Measured Time | The time spent on each lesson is measured |
| alert | Delay Alerts | Managers can be alerted when a lesson takes too long |
| closing title |  | Taskmaverick shows managers if training is working. |

**Automated Certification** (lib/remotion/certificationCut.mjs; 59.4 s with the narrator, was about 78; 71.1 s without)

| scene | label | the narrator |
| --- | --- | --- |
| title |  | Certificates Should Be Tracked And Renewed Automatically |
| given | Expiration Dates | Each certificate can be given an expiration date |
| renew | Automated Renewal | Before it expires, the person can be tasked to renew it |
| upload | Outside Certificates | Third-party certificates can be uploaded, and tracked too |
| courses | Courses Inside | A certificate can include courses, each with its own expiration |
| reassign | Reassigned Early | A course can be reassigned before it expires |
| kept | Done On Time | Completing it on time keeps the certificate active |
| missed | Deadline Missed | Missing the deadline expires the certificate |
| lessons | Lessons Inside | Each lesson of a course can also have its own expiration |
| lesson | One Lesson | A single lesson can be reassigned on its own |
| lessonMissed | Chain Reaction | Missing it expires the course, and the certificate |
| dashboards | Live Dashboards | Dashboards show each certificate's status, and its days left |
| closing title |  | Taskmaverick keeps teams certified, without chasing anyone. |

- **In each plan:** `TITLE_WORDS` (`mark: {all: true, kind: 'underline'}`), `st.title.still`, `SAYS` (no `conclusion` any more), `CLOSING_WORDS`, `NARRATION`; the sentence `conclusion` is said with `st.say`, marked `closing` and `stays`; `B.artOut = st.until(<the sentence before>)` is when the picture goes, and the band's color goes with it (`told.shadeAt`).
- **Voices:** the narrator's and the plain film's made for the three boards (`npm run gen:voice -- --video <board>`, `-- --layout plain --video <board>`). The scripts under the slides of the rows dt-v2, lm-v2 and ce-v2 made again (`node scripts/storyboard-narration.mjs dt-v2 lm-v2 ce-v2`).
- **Not done:** the pictures of those rows (the white words of each slide, the closing title's slide): `npm run gen:storyboards -- --only dt-v2,lm-v2,ce-v2`, the site running.
- **Mine, to look at:** every word. Live Monitoring's "Which lessons are in progress" and "And which lessons have been completed" lean on the line before them. In a narrator's film a scene's action takes the time of its line: the shorter lines make the films shorter and some actions quicker.

## Automated Coaching: the repetition scene (the user, 2026-11-20; checked as data in node, NOT looked at or played)

The user pasted the narrator's line of that scene as they had retyped it, "Micro-Training is needed, due to people's short attention span. People also forget, making repetition essential to retention and learning.", and asked: "can you change the action in automated coaching when we say what's above. making sure it matches what are we saying". The scene still played the action of the older line ("Important training can be automatically repeated"): the cursor opened Ben R, then Sexual Harassment's name and its four days. Nothing in it was about micro lessons or a short attention span.

| as he says | the picture |
| --- | --- |
| Micro-Training is needed, | the cursor opens Ben R on the Timeline (Anna F's lessons fold as his open) |
| due to people's short attention span. | MICRO: three of his days with one lesson each (the 2nd, the 5th, the 9th) are underlined one after the other, the date and the count; a tag pops over each: "≈ 1 min", what one lesson takes |
| People also forget, | those go; one lesson's name is underlined: Sexual Harassment |
| making repetition essential to retention and learning. | REPETITION: that lesson's four days of the month (5, 12, 19, 26), one by one from left to right, the last on his last word |

- **Placed by the line itself:** `partsOf(line)` gives where each part starts (a comma or a full stop ends one, a full stop starts a sentence). The second sentence's start is `B.forget`, the comma before it `B.micro`, the comma after it `B.repeat`. Retype the line and the beats move; with no such comma or full stop they fall back to shares of the line. Each beat keeps a least time (three short lessons: 1.6 s; the four days: 1.6 s).
- **The tag** is the film's (the Timeline shows no minutes), as the "adds up" scene's are: `minutesOf(1)`, from the mission's Estimated Time.
- **The cursor** stays after opening Ben R and points at each count as it is underlined; where two come sooner than it can travel, it skips to the next (in the narrator's film the three short lessons are 0.75 s apart, so it points at the first and the last).
- **The camera of the zooming variation:** in on Ben R's three short lessons, then on Sexual Harassment's name and first day, along its row with its days, then out.
- **Where:** lib/remotion/coachingCut.mjs (`MICRO_DAYS`, `partsOf`, the beats `B.micro`, `B.microDays`, `B.forget`, `B.repeat`, `B.oftenDays`; the tags in `stateAt().web.tags`). The film told without the narrator plays the same beats at their least times. The narrator's film is 88.2 s.
- **Not done:** the row ac-v2 on All storyboards is not made again.
- **Doubts to look at:** whether "≈ 1 min" over a day reads as "short" on its own; the 0.5 s between the name being underlined and its first day.

## Live Monitoring: the Personal Board (the user, 2026-11-20; voices made again, the plan checked as data in node, the board NOT looked at or played)

"in live monitoring, we should show the personal board, it's the one that has the lessons not courses", then, while it was being done, "and there is no pending, it's either open, claimed or closed".

- **The page:** Overview › **Personal Board** › Running: its tab is the one underlined, the toolbar is that board's (Bulk Action, Only Boosted; the views include Timeline). It was the Course board (Cancel Course).
- **The rows:** grouped by person as before; under each person, where the course was, the group the product gives a person's missions, "Organization Missions", with how many lessons it holds and, in orange, how many are open and claimed. It has no state and no timer of its own (the course rows said "● Pending" and ran two timers). The lessons under it are unchanged: Open, Claimed or Closed, with their timers.
- **While the film runs:** Ben Rivera's lesson still closes on screen; his group's count of claimed lessons goes down by one. Nothing "closes with it" any more (the course did).
- **The words:** the film said pending, in progress and completed. Now the product's three states:

| scene | label | the sentence | the narrator |
| --- | --- | --- | --- |
| pending | Open Lessons | See Which Lessons / Are Still Open | They can see which lessons are still open |
| process | Claimed Lessons | See Which Lessons / Are Claimed | Which lessons have been claimed |
| completed | Closed Lessons | See Which Lessons / Are Closed | And which lessons are closed |

  (The sentences' ids are still `pending`, `process`, `completed`: they are keys, kept so the slides' notes and the voices' files stay matched.)
- **Where:** components/sections/MonitoringStage.jsx (`group`, `CourseRow` drawing a `plain` group with `totals`, `runRows`, `<OverviewBoard board="Personal Board" tools="running">`); lib/remotion/monitoringCut.mjs (`SAYS`, `NARRATION`). The section's slide videos draw the same stage, so a new capture of them would show the Personal Board too.
- **Lengths:** 30.7 s with the narrator, 35.4 s without. Six voice lines made again; the script under the slides of the row lm-v2 made again.
- **Not done:** the pictures of the row lm-v2 are not made again. The section's own slide videos still say the narration's words ("Pending", "In Process", "Completed": lib/sections/live-monitoring.mjs); nobody asked.
- **Mine, to look at:** "Organization Missions" as the group's name (the product's own for what is assigned to a person, as on the user's picture of the Timeline); whether that group's row should show anything else.

## Automated Certification: the list's states and its Priority (the user, 2026-11-20; the voice line made again, the plan checked as data, the list NOT looked at or played)

A picture of the film's last scene, the Certifications list, with: "here it's either active or inactive, no expired. also there is no days left, call it priority instead of low, medium and high".

| column | before | now |
| --- | --- | --- |
| Status | Active (green), Expired (red), Inactive (gray, a failed one) | Active (green) or Inactive (gray): an expired or failed certificate is Inactive |
| the fifth column | Days Left: 365, 168, (-42) in red ... | Priority: Low, Medium or High |

- **Priority by certificate** (`PRIORITY` in components/sections/CertificationStage.jsx): Food Safety Certification High, Forklift Operation High, Allergen Awareness Medium, First Aid & CPR Medium, Driver's License Low. Mine: the user gave the column and its three values, not which certificate has which.
- **The film:** it outlines the Status column, then the EXPIRATION PERIOD column (`col-expiration`; it was `col-days`). The narrator: "Dashboards show each certificate's status, and its expiration period" (it was "... and its days left"). A first version outlined Priority and said "and its priority"; the user: "expiration date not priority!", then "experiation period sorry". The Priority column is on the list but is not outlined or said. That line's voice was made again. 59.7 s with the narrator.
- **Unchanged:** the Expiration Period and Active Persons columns (an Inactive certificate has 0 active persons). The certificate's own card in the earlier scenes still says Active / Expired and has Days Left in its strip: that is the product's card, drawn from the user's picture of it. The film still says a certificate "expires".
- **Also:** the section's slide spec names the same column (`col-expiration` in lib/sections/automated-certification.mjs).
- **Not done:** the pictures of the row ce-v2 are not made again (its script was).

### The list looks like the Personal Board (the user, the same day; written, NOT looked at or played)

"also this dashboard make it look like personal board with the vertical space the gray above the name etc..." The Certifications list of the film's last scene (`PeopleCerts`) now has the product's own sizes, the ones measured on the user's pictures for Automated Coaching's Timeline:

| what | before (on the picture) | now |
| --- | --- | --- |
| the page | 1110 px, seen 1.44 times bigger | 1600 px, a px for a px |
| top bar | 48 (69) | 42 |
| toolbar | 52 (75) | 46 |
| header | 46 (66), no gray line over it | 36: a gray line, then the 2 px blue line under it |
| a row | 42 (60) | 37 |
| the blue rectangle round Certifications | 1.5 px (2.2) | 2 px |
| the tags | 18 px tall | 16.5 |

- **Columns in the film:** the same seven, wider: 470, 150, 150, 230, 160, 200, 240 (`FULL_COLS`); about seventeen rows are seen at once (they were nine), so the list's scroll in that scene is short.
- **Where:** `.sec-ac-web.is-board` and `.is-full` in components/sections/automated-certification.css (the same numbers as `.sec-co-tl` in automated-coaching.css: change both), `FULL_W` / `FULL_COLS` in components/sections/CertificationStage.jsx. The section's slide stage (1110 px) gets the heights, not the width.
- **Not changed:** the other Certifications page of the film, with the courses and the details panel (`CertsPage`, 1440 px): nobody asked.
- **Doubts to look at:** the text is 13 px now, as on the Personal Board, so it is smaller on the picture than it was; the outlines of the Status and Priority columns over the new widths.

## Automated Coaching, a third round: ten comments on Variation 4 (the user, 2026-11-19; checked as data in node, NOT looked at or played)

"read new comments in automated coaching and fix it." Ten pins on Variation 4 (`vcomments` lists them under `[v4]`; Variation 3's nine are the two rounds before). Variations 3 and 4 share one plan, so both have all of it but the two that are about the camera.

| s | comment | what the film does now |
| --- | --- | --- |
| 4.1 | "start with this no fade in, and highlight with yellow" | the opening title is there from the first frame (it was typed as the narrator talked), and "Efficiently" and "Without Disrupting" are underlined in yellow as he gets to them (`title.still`, `TITLE_WORDS.mark`; CutParts `TypedTitle`) |
| 12.3 | "put avatars on top of phone where the notification island is, and scale up the phones more" | each face sits on its phone, over the island; the three phones are 361 x 720 (were 305 x 608) (`PHONE`) |
| 20.4 / 41 | "start center not elsewhere" / "keep the text on the center all the time on all phone scenes here" | the words at the phone's right are in the middle of the picture's height in every phone scene and follow nothing (`beside()`) |
| 41 | "move the cursor here to highlight the translation" | the cursor presses the language button as he starts, goes to the lesson's text, now Spanish, which is outlined, then presses play on his last word |
| 35 | "stop the ai voice in label facing out." | the English is heard to "…Keep every label facing out." and stops (4.4 s; its own clip, `storage-rules-en-2`); the bar stops there |
| 45 | "also stop in inferiories not before" | the Spanish is heard to "…estantes inferiores." (3.3 s; `storage-rules-es-1`); the 2 s cut with a fade is gone |
| 54.1 | "do not zooming nor highlight right now, zoom in when we say lesson distrubition" | the dashboard is seen whole and untouched until the narrator says "lesson distribution" (54.3 s: `saidShare`); then the two days are outlined and, in Variation 4, the camera goes in |
| 62 | "use the yellow cursor to highlight what we are underlying "just what's in in the bottom line that we are highlighting"" | in "adds" the cursor points at each count as it is underlined (the counts, not the dates), one after the other (`pointAlong`; the three days are 0.97 s apart so it can get there) |
| 71.6 | "use cursor here too and make paning smoother" | in "repeated" the cursor stays after opening Ben R and points at each of Sexual Harassment's four counts; the glide along the row is on a soft curve, 1.5 x (was 1.75), over the 3 s its days take (was a steady 1.5 s) |
| 87.1 | "do not fade out conclusion" | the closing title stays to the film's last frame (`closing.stays`) |

- The film is 85.5 s (was 88.4: the lesson's audio is shorter). No narrator's line changed; two lesson clips were made (`node scripts/generate-lesson-audio.mjs`).
- **Not done:** the comments are open; the row ac-v2 is not made again.
- **Doubts to look at:** which words of the title are underlined (mine: the user said "highlight with yellow", not which); the face's size on the island (78 px over a 110 px island); the cursor's place at each count (the cell's bottom right corner).
- **The title's yellow line is under ALL its words, with the voice (the user, right after: "yellow line should highlight all title words with voice, nevermind on what I told u"; the message before it, yellow letters instead of a line, was taken back).** `TITLE_WORDS.mark = {all: true, kind: 'underline'}`: every word is underlined, each as the narrator gets to it and in the time he takes to get to the next, so the line runs along the title at his pace (the words of a line share one line). `TypedTitle` in CutParts.jsx (`mark.all`).

## Automated Coaching and Reactive Training: the comments of 2026-11-20 (checked as data in node, NOT looked at or played)

The user: "fix the video automated coaching and reactive training based on the comments". Five pins on Automated Coaching's Variation 4, four on Reactive Training's Variation 3
(`node scripts/storyboard.mjs vcomments --video <board>`). Three things were asked back before writing: Reactive's missions ("3 missions, 1 avatar each"), the title's line
("Keep it, but shorter"), the dashboard's zoom ("Whole dashboard"). The comments are still open: nothing was played.

### In every film: a swipe is from the center

"don't press to swipe up on all of them, always swipe up from center on all of the videos even reactive training etc.."

- To go from one screen of a phone to the next the cursor no longer presses a lesson's down arrow: it **swipes up from the center of the screen** and the screen slides with it.
  `swipe(from, M, <target>)` of `cursorPlan` (lib/remotion/cutCore.mjs): the target is what is swiped and does not move (`.rc-lsn-window`, the screen of a `LessonMission`;
  `.rc-sp-inphone`, a panel in a phone). The cursor arrives `CURSOR.go` after `from`, holds for the move, and the page slides in that same move.
- A swipe's spot is the **middle** of its target, from 64 % down it to 36 % (`spotAt`, components/remotion/CutParts.jsx). It was 46 px from the target's right edge, so
  Improved Quality's three swipes (the proofs, the phone's list, the report) are centered too.
- A click after a swipe sets off once the swipe is done (`B.x + M`): sooner, the cursor would leave in the middle of it (the plan's check: scratch `check4.mjs`).
- Done in Automated Coaching (to the text, to the quiz), Reactive Training (the audit's page, to the quiz) and Dynamic Testing (the test's page). The pages that scroll by the
  clock in the other films (panels with no phone, web pages) have no cursor on them: not changed.

### Automated Coaching (lib/remotion/coachingCut.mjs, components/remotion/CoachingCut.jsx)

- **"skip to quiz do not hit translate with cursor, just translate without the action of clicking the translation button"**: the second press on the language button (`B.back`)
  is gone. The Spanish heard, the cursor swipes on to the quiz, which is in English (it is never translated: `Q = QUIZ.en`, its header and its button English); the text lesson
  goes up still in Spanish, and the header's language button turns back half way through the slide (`B.en`).
- **"no zoom in, keep board this size"** (asked: the whole dashboard): `ZOOMS = false`. The layout 'narrator-zoom' is still the one that plays, with its comments, and is now the
  narrator's film with the page never moved. The camera's keys are still written (`cam`): `ZOOMS = true` gives it back.
- **"cut the line behind"**: the title's yellow line is **one bar that travels under the title with the voice**. It took three tries. A line a word, cut at the spaces
  (asked: "Keep it, but shorter"): "do not cut lines this way, keep continuous, but fade out basically what's behind, like make it's max length 2 words". A continuous line
  fading out two words back: "dude not like this, it should be one line that starts small reach a certain length like 5 cm and keeps it, no fade in just moves then at the
  end 0 cm". So: ONE bar, never faded, never cut. Its head is where the voice is (from a word's left edge to the next word's as that word is said), its tail 240 px behind
  (`TITLE_RUN.len`): it starts with no length at the first letter, grows to 240 px as the head sets off, keeps that length as it moves, and once the last word is said the
  tail comes up to the head in 0.3 s. A title on two or three lines is one way for it: as the head goes on under the next line the rest of the bar is still leaving the
  line before. `TypedTitle`, `TITLE_RUN` in components/remotion/CutParts.jsx; a bar a line of the title (`.rc-title-run`), placed each frame from the words' own places
  (`data-tw`, their layout px). Every film whose title underlines all its words. As data, with the words' widths estimated (scratch `title_run.mjs`): 0, then 240 px from
  0.8 s to the end of the reading, then 0; it never goes back.
  **Longer, and under the closing titles too** (the user, having seen it: "make it longer", then "add it to conclusions too and make it longer a bit more"): `TITLE_RUN.len`
  is 520 px (240, then 420). `placeRun` is the one place that puts the bar; `TypedTitle` and `ClosingTitle` both call it. Under a closing title the bar goes with its words as
  they are typed, and its last word takes what is left of the narrator's line, so it has gone 0.3 s after his voice ends, before the film's last frame (a flat half second
  left a stub on Reactive Training's last frame, by the numbers). The title itself stays. The bar was INVISIBLE at first: the stylesheet hid it and the code only cleared its
  own inline style; it is `display` now, set to block or none each frame.
- **"critical training here then micro.."**: the order is now ... adds, **critical training** (`conclusion`, "Strategic Emphasis"), **micro-training** (`repeated`), the closing
  title. Critical training is still on the dashboard: the cursor opens Ben R there now (`B.ben`), the HR and the safety lessons' names are underlined, then their days.
- **"when we go to micro-training we go to 4 mission chips with a schedule , with a mission having text and shown and another like a video a playing etc.. and a schedule on them
  showing how they repeat, and animation showing the repeatition of lessons"**: micro-training leaves the dashboard (it goes as the words change, `B.micro`) for **four missions
  side by side** (`MICRO`, `MICRO_LIST`; `Micro` in CoachingCut.jsx; `.rc-co-sched`, `.rc-co-month`). A column, from its top:

  | piece | what | where (stage px) |
  | --- | --- | --- |
  | the card | the board's own mission card (`Card`), 334 x 129, its timer running from its pop | y 22 |
  | the lesson | the product's viewer (`MediaCard`, 252 x 318) | y 167 |
  | the schedule | a purple pill, the times it has come back so far at its right (×4) | y 499 |
  | the month | four weeks of seven days, M T W T F S S over them | y 551 to 674 |

  | mission | its lesson shown | schedule | days lit |
  | --- | --- | --- | --- |
  | Storage Rules | a text (the section's written lesson) | Mon · Wed · Fri | 12 |
  | Stock Shelving | a video, playing (the shelving clip, a second a second) | Every 2 Weeks | 2 |
  | Fire Safety | a picture (public/demo-quality/proofs/fire-extinguisher.jpg) | Twice A Week | 8 |
  | Knife Safety | a quiz, its two right statements ticked | Every Week | 4 |

  The beats follow the narrator's line, part by part (`partsOf`): "Micro-Training is needed," the cards are posted; "due to people's short attention span." the lessons come
  under them; "People also forget," the schedules; "making repetition essential ..." the months come and a month goes by, a day at a time (a yellow ring on the day it is on),
  each day a lesson comes back on lighting up, the last on his last word. With the line as it is saved: cards 73.8 s, lessons 75.4, schedules 77.6, the month 79.1 to 81.5.
  Stock Shelving's and Knife Safety's schedules are the Timeline's (twice a month, every week); the two others and the quiz's statements are written for the scene.
- The film is 88.0 s (it was 88.2). No voice to make: no line changed.

### Reactive Training (lib/remotion/reactiveCut.mjs, components/remotion/ReactiveCut.jsx)

- **"move written notice/quiz here before survey"**, **"this written notice should be before in the last mission before the survey"**: audit, again, **notice, quiz**, survey,
  closing. The lesson that is opened is the audit's last mission, the second Fail's. The survey is last and its lesson is only posted.
- **"show three missions per answer and each one has three avatars, show a mission at a time, so 3 then maybe 1 and that 1 will go to the phone to show a written notice"** (asked:
  three missions, one face each): the first Fail posts Workplace Safety to **three people** (`TEAM`: Ben R, Leo T, Carla M), a card each, popping one at a time, one under the
  other (`k3` 1.1), the first level with its Fail (a straight arrow; the two others' arrows branch down from it), outlined as one once the three are there (`.rc-rt-box`). As
  the film goes on to the second Fail they **fold into a pile** (`B.fold`, `team.fold`), their faces in a row at its right: that leaves the room under them for the second
  Fail's **one** card (Fire Safety, Leo T, `k` 1.3), level with its own Fail.
- That one is pressed and opens **inside the audit's phone**, over the audit (`a.mission`); the card, its arrow and the pile go, and Leo T's face goes from the card's right to
  the phone's island: it is his phone from there. Claim, the written notice ("1/2 Fire Extinguishers"), a swipe to the quiz. The lesson (`LESSON`: its text, its question, its
  options) is written for this film; it was the survey's How To Inform Management.
- **"put avatar on the right of the missions for this and before"**: a mission's person is a face **at the right of its card** (`Face`: the avatar, its name under it), on every
  card of the film; the card itself has no avatar any more (`lessonOf`).
- The audit's page is scrolled by the cursor's swipe from the screen's center; the lesson goes from its notice to its quiz the same way.
- `TREE`: `pair` is gone; `first`, `k3`, `w3`, `h3`, `list`, `pile`, `span3`, `face`, `face3`, `faceGap`, `row`; the phone, the card and the face are centered together (`x0`).
- The film is still 39.9 s. No voice to make. The first scene's action is played 1.63 times its own speed (a swipe, a press and three cards in a line of 3.3 s).

### Not done, and doubts to look at

- The comments are open on both boards. The rows ac-v2, rt-v2 and dt-v2 of All storyboards are not made again (`npm run gen:storyboards -- --only ac-v2,rt-v2,dt-v2`, the site running).
- Where the second Fail's card ends up: it is level with its Fail as the picture measures it, but kept under the pile and over the words; if the two Fails are closer than about
  190 px on the picture its arrow has a bend.
- The pile: the three cards overlap by all but 10 px; whether that reads as three missions.
- The month goes by in 2.4 s (a day in 0.08 s): whether the lit days can be followed.
- The words written for these scenes (Fire Safety's text and quiz, Knife Safety's statements, two schedules).

## Reactive Training's Variation 4: the next answer's mission alone (the user, 2026-11-20; checked as data in node, NOT looked at or played)

The user, with a picture of Variation 3's second scene (the first Fail's three cards in a pile, their faces in a row, the second Fail's card under them): "here give me another
variation where u fade out the first three then scroll up to show just the mission on next answer".

- **Variation 4**, the look `remotion-narrator-alone` (lib/storyboardVariations.mjs), the layout `'narrator-alone'` (`ALONE_LAYOUT`, lib/remotion/reactiveCut.mjs). It plays.
  Variation 3 (the pile) is untouched and keeps its four comments. Back to it: `node scripts/storyboard.mjs variation-use v3 --video reactive-training-v2`.
- It is the narrator's film: the same words, the same voice (a layout named 'narrator-...' shares the narrator's audio: `narratorLike`), the same length (39.9 s). Only the
  second scene differs:
  1. as the words change (`B.fold`) the three cards, their faces and their arrows **fade out** (0.4 s); they do not fold into a pile;
  2. the cursor **swipes up from the screen's center** (`B.scroll2`) and the audit's page goes up until the extinguishers' Fail is level with the middle of the room at the
     phone's right (y 364: the middle of where one card stands, `T.one`);
  3. the cursor presses that Fail and its **one card** (Fire Safety, Leo T) pops there, alone, its arrow straight, his face at its right, outlined.
  With the saved words: the fade 12.1 s, the swipe 13.4, the press 14.5, the card 14.8. The scene's action is played 1.48 times its own speed (a swipe more than Variation 3's).
- **The page goes past its end if it takes that.** The extinguishers' question is the audit's last: the product would stop before it is that high. `PanelScroll`
  (components/remotion/SectionParts.jsx) has two new things for it, both additive: a place can be `{target, y}` (that element's middle at `y` of the picture, in stage px),
  and a place can be said `over` (`scroll.fromOver`, `scroll.toOver`): not kept inside the page. The room under the question is then empty.
- Registered as the zoom variation was: `CUTS['reactive-training-v2'].layouts['narrator-alone']` (lib/remotion/cuts.mjs), `VOICED_BOARDS` (lib/remotion/cutTitles.mjs), the
  look in `LOOKS`, and in D:\Documents\Saas\videos the composition `RT-Cut-Narrator-Alone` (`npm run render:rt-cut-narrator-alone`).
- **Doubts to look at:** how much of the phone is empty under the last question once it has come up; where the Fail really ends up (the card is put level with it as the picture
  measures it, so the arrow stays straight either way).

## Automated Coaching's Variation 5: micro-training as a list (the user, 2026-11-20; checked as data in node, NOT looked at or played)

The user, with a picture of Variation 4's micro-training (four missions side by side) and three elements of their own design (a list of wide Media rows with a picture at the
right; "Repeat Training", a purple line round three cards with the days at its left and a repeat sign at its right; an opened card, "Media ... Making Pizza", over a picture
with a round blue play button): "also make me another variation of this where we show the mission vertically on top of each other with an thumbnail of what it has, I sent you
some elements please use as much as possible of those style in this variation".

- **Variation 5**, the look `remotion-narrator-rows`, the layout `'narrator-rows'` (`ROWS_LAYOUT`, `ROWS`, lib/remotion/coachingCut.mjs; `MicroRows` in
  components/remotion/CoachingCut.jsx; `.rc-co-row`, `.rc-co-thumb`, `.rc-co-play`, `.rc-co-popcard`, `.rc-co-loop`, `.rc-co-day`, `.rc-co-sign`, `.rc-co-week`). It plays.
  Variation 4 (side by side) is untouched. Back to it: `node scripts/storyboard.mjs variation-use v4 --video automated-coaching-v2`.
- It is the narrator's film: the same words, voice and length (88.0 s). Only micro-training is drawn another way, with their three elements:

  | their element | here | where (stage px) |
  | --- | --- | --- |
  | the list of Media rows | a row a mission, 548 x 132 (theirs 1.2 times): the logo and "Media" over its name in bold Poppins, a thumbnail of what it has at its right (210 wide) | x 526, y 96 / 246 / 396 / 546 |
  | the opened card | "Media" and the name over a big picture with the round blue play button, 600 x 466, over the dimmed list; it grows out of its row | x 500, y 139 |
  | "Repeat Training" | a purple line round the list, its title over it, a day on its left side at each row (Mon, Tue, Thu, Fri, as theirs), the repeat sign and the week on its right side | x 462 to 1138, y 68 to 706 |

  | mission | its thumbnail |
  | --- | --- |
  | Storage Rules | the text's first lines |
  | Stock Shelving | the video's picture under a small play button |
  | Fire Safety | the picture |
  | Knife Safety | the quiz's options, two ticked |

- The beats are the parts of the narrator's line (`partsOf`), with the line as it is saved: "Micro-Training is needed," the rows are posted, from the top (73.8 s);
  "due to people's short attention span." Stock Shelving's card pops up over the dimmed list (75.4), its play button is pressed and the video plays (76.0), then it goes back
  into its row (77.2); "People also forget," the frame is drawn from its top left corner, the days and the repeat sign pop (77.6); "making repetition essential ..." **the
  week goes round**, twice (78.7 to 81.4): a light runs down the left side, each day turning white and its row popping with a purple edge as it passes (the lesson is posted
  again), then back up the right side through the repeat sign, which turns half a turn; "Week 1", then "Week 2".
- Their purple is for a white page; on the film's dark it is lighter (#a78bfa the words, #8b5cf6 the line). The rows and the card are white, as theirs.
- Registered as the zoom variation was (cuts.mjs `layouts`, `VOICED_BOARDS`, `LOOKS`), and in D:\Documents\Saas\videos the composition `AC-Cut-Narrator-Rows`
  (`npm run render:ac-cut-narrator-rows`).
- **Doubts to look at:** the frame's line is cut where a day or the repeat sign stands on it (an svg mask): whether the cuts are the right size; the text's and the quiz's
  thumbnails (small letters in a 210 px picture); the video plays only 1.2 s in its card; a round of the week takes 1.3 s.

## Automated Certification: the comments of 2026-11-22 (written, NOT run in node, NOT looked at or played)

Four pins on the narrator's variation (`vcomments --video automated-certification-v2`), placed on the film by its seconds:

| pin | second | the film there | the comment |
| --- | --- | --- | --- |
| 1 | 11.7 | `renew`: the certificate at the left, the Renew Certificate card at its right. The pin is UNDER the certificate | "open mission down the pop into a phone, arrow down to a mission" |
| 2 | 23.4 | `courses`: Certifications, the certificate open to its two courses, just before the tree | "stay here when talking about courses/expiration date and open phone on top of dashboard" |
| 4 | 40.0 | `lessons`: Certifications, Course A open to its lessons, just before the tree | "same thing here as comment 2 bring what's next" |
| 3 | 47.8 | `lessonMissed`: the tree, for one lesson | "same thing here as comment 2" |

Asked, because pin 1 reads two ways: **the card under the certificate, then opened in a phone**; and where the phone stands over the dashboard: **at the right, the rows readable**.

**What changed** (lib/remotion/certificationCut.mjs, components/remotion/CertificationCut.jsx + `.css`; both layouts, the same words, labels and narrator's lines: no voice to make):

- **2 `renew`: the arrow goes DOWN.** The certificate goes up (0.75 of its px) and the Renew Certificate card pops UNDER it, Anna F's name over the card, a purple arrow down from
  the certificate to it, the date ("08-24-2027", "30 days before it expires") beside the arrow (`CHAIN`, `Down`, `.rc-ce-label.is-side`). It was at the certificate's right.
- **3 `upload`: the mission opens in a phone, the same mission.** The two glide to the left and Anna F's phone pops at their right (`CHAIN.phone`: the product's `Device`, 0.86,
  as tall as the room over the words; her face on its island), an arrow from the card to it; the mission opens in it from its card (the section's Mission Details in a
  `.rc-sp-inphone` box, `IN_PHONE`); the cursor presses Add document there. It is HER Renew Certificate mission now (`RENEW_MISSION`: "Attach your renewed certificate",
  "Food Safety Certificate.pdf", issued by County Health, expires 09-23-2028), one thread. It was a camera pan to Leo T's Upload Driver's License, a bare panel in the
  middle of the room. Nothing scrolls: the phone's screen holds the whole mission.
- **5 to 7, 9, 10: no tree. Certifications stays, the phone opens on top of it.** The page is there from `courses` to the last missed lesson. For `reassign` Course A's
  Notification Period ("30 Days") is outlined, then Anna F's phone pops over the page at its right, over the details panel (`OVER`: 0.84, x 1233, y 36; the page a little darker
  under it, `.rc-ce-shade`), a purple arrow from that row to the phone (`RowArrow`, measured on the page), and the three lessons are posted to her Personal Board. `kept`: they
  are closed in the phone (the Closed tab), the certificate's Status, Active, is bumped and outlined. `missed`: posted again, the timers run to red, the certificate's Status
  turns **Inactive** (its Active Persons 0), outlined. `lessons`: the phone goes, the certificate is Active again, the cursor opens Course A. `lesson`: Safe Food Temperatures'
  Notification Period ("14 Days") is outlined, the phone opens again, that one lesson is posted. `lessonMissed`: its timer runs to red, Course A's Status turns Inactive, then
  the certificate's, each outlined in turn.
- **The states are the page's own** (`CertsPage`'s `s.live`, components/sections/CertificationStage.jsx): Active / Inactive, the product's two (the user, 2026-11-20); a course
  shows none ("-") until it expires. There is no check, no X and no "Missed: due ..." label any more: they were the tree's.
- **The stage, additive only:** `UploadPhone` takes `s.place` (inside a phone) and `s.mission` (its own words; the slides keep Leo T's driver's license); `License` takes its
  words; a cell of `CertRow` can have its own style; in the film (`bare`) the Status and Notification Period cells say their names (`status-cert`, `status-course-a`,
  `notify-course-a`, `notify-a2`).
- **Gone from the plan:** `TREE`, `PAN`, `UPLOAD`, the layers `upload`, `tree`, `board` (now `chain`, `opened`, `certs`, `over`, `people`).

**The phone was under the page (the user, 2026-11-23, with a picture of the `kept` scene: the dashboard, Anna F's face over the details panel, no phone: "where is the phone").**
The page is a `.iq2-report`, z-index 4 in the art; the phone (`.rc-sp-device`) is z-index 3, the shade and the arrow have none, the face 4: so only the face was over the page.
`.rc-ce-over { z-index:6 }` (components/remotion/CertificationCut.css) makes the phone's layer a stack of its own above the page. **Anything a film puts ON TOP of a web page
(`.iq2-report`) needs its layer above z-index 4**: a `Layer` has no z-index of its own, so what is in it competes with the page by its own z-index.

**Not done.** The four comments are still open (not marked done: nobody has seen the film). The row ce-v2 on All storyboards is the old film's: make it again with the site
running, `npm run gen:storyboards -- --only ce-v2`. The plan was not made in node this time (the session's no-testing rule), so its length and beats are not read back: the
last known length was 59.7 s with the narrator.

**Doubts to look at:** the words stay in the band under the phone of scene 3 (the phone films put them at its right: here the certificate and its card are beside the phone);
the certificate turning Active again when the lessons' part starts; whether "Inactive" on a course's row reads as expired; the arrow from the row crosses the row's two last
cells (both "-"); the County Health document's first page (the license's layout with other words); the phone over the page hides half of the Tag column.

## The rest of Training: Learning Efficiency, Mass Broadcasting, Data & AI (the user, 2026-11-23; voices made, files parsed, NOT looked at or played)

"now do all the rest of training, fix them same way we have the previous ones". The three Training boards that had no film have one now, told as the five before them
(lib/remotion/sectionCore.mjs is the style; today's Automated Certification is the latest model): Variation 2 (the look `remotion`) and Variation 3 (`remotion-narrator`,
which plays) on each board, both voices made. Written by three workers at once, one a film, each inside its own plan, component and stage; registered by the parent.

| board | cut | plan, component | with the narrator | without |
| --- | --- | --- | --- | --- |
| `learning-efficiency-v2` | `LE-Cut` | lib/remotion/learningCut.mjs, components/remotion/LearningCut.jsx (`.rc-le-*`) | 53.1 s | 61.9 s |
| `mass-broadcasting-v2` | `MB-Cut` | lib/remotion/broadcastCut.mjs, components/remotion/BroadcastCut.jsx (`.rc-mb-*`) | 43.1 s | 56.9 s |
| `training-data-ai-v2` | `TD-Cut` | lib/remotion/trainingDataCut.mjs, components/remotion/TrainingDataCut.jsx (`.rc-td-*`) | 22.0 s | 28.5 s |

**Learning Efficiency** (Ben R; title "Teams Should Learn More / In Less Time"; closing "Taskmaverick Makes Every Minute / Of Training Count"):

1. `skip`: his phone, big, the words at its right; the lesson Stocking Shelves Safely on its video's screen, claimed; the cursor presses play, then swipes up from the center: the quiz.
2. `quiz`: it ticks two statements (the second is wrong) and presses Submit & Close.
3. `fail`: "The lesson will repeat until you pass." under the quiz (`note` of `LessonMission`, new), outlined; the screen slides back to the video, which starts again.
4. `history`: Overview › Course › History edge to edge; the Duration column outlined.
5. `budget`: the page stays; the cursor clicks the lesson's row, its side window slides in; "Skipped to the quiz", then the row's duration, outlined.
6. `context`: the phone again: Closing Checklist in it; the cursor swipes to step 4 and presses the training: the lesson opens in the same phone over the mission and plays.
7. `audits`, 8. `tests`: a card and the two missions it raises at its right (a branching purple line, each person a face at its card's right), the same places for both.
9. `knowledge`: the team's tablet; Menu, Knowledge Base (the one scene with a tablet: only the tablet has it).
10. `certs`: the certificate, an arrow DOWN to the refresher lesson under it.

**Mass Broadcasting** (ONE announcement, New Allergen Policy, from Maria L to five people; title "Announcements Should Be Understood / By Every Recipient"; closing
"Taskmaverick Confirms Announcements / Are Received And Understood"; the words in the band all the way):

1. `document`: the announcement's card alone; it is sent: five copies pop at its right, each person a face at its card's right; Carla M's opens INSIDE HER PHONE (Claim, then "1/3", the policy's text, outlined).
2. `video`: a swipe up from the center: "2/3", the clip plays.
3. `confirm`: a swipe: "3/3 Quiz", two ticks, Submit & Close; the phone goes; three copies are Closed (gray), outlined.
4. `delays`: Ben R's and Dan K's are still Open, their timers run to red; a Confirmation Delay ticket pops for the sender, outlined. No check or X on a face.
5. `dashboards`: Overview › Personal Board edge to edge, its timers running; its list goes down.
6. `notReviewed`, `reviewing`, `understood`: the page stays; the Open, then the Claimed, then the Closed announcements outlined as rows up to their column, with its title.

**Data & AI** (title "Training Should Be Measured / Down To Every Lesson"; closing "Taskmaverick Collects The Data / AI Needs To Improve Training"; one web app edge to edge):

1. `people`: the Reports page; the cursor clicks Training Summary (its side panel slides in), then Open: the report; its ten people outlined.
2. `trainings`: the cursor opens Anna Fischer: her ten trainings unfold, outlined.
3. `lesson`: the Course board's History; the cursor opens Food Safety Course; the Open column (how long each waited), then the Claimed column (how long each took), outlined with their titles.

**The narrator's lines** are each plan's `NARRATION`, in the hand of Automated Coaching's. Four were made longer after the first voices, because their scenes were played at
about twice their speed (`FIT`): Mass Broadcasting's "An announcement can be sent to everyone at once, with a document", "The same announcement can also include a video",
"Passing a quiz can be required, to confirm receipt and understanding"; Learning Efficiency's "Failing the quiz repeats the lesson, until it is passed".

**Shared pieces touched:** a quiz of `LessonMission` takes `note` / `noteOp` (components/remotion/SectionParts.jsx, `.rc-lsn-note`). The stages got additive hooks only:
`bare` on LearningStage's History, BroadcastStage's Dashboard and TrainingDataStage; `place`, `timer`, `pressed`, `tileMeta` on LearningStage's work mission; numbers by the
clock for TrainingDataStage's `panel` and `level`.

**Registered:** `CUTS` (cuts.mjs, with the narrator's layout), `CUT_COMPONENTS`, `VOICED_BOARDS`, `LOOKS` (`remotion`, `remotion-narrator`), `ROWS` of capture-cuts.mjs
(`le-v2`, `mb-v2`, `td-v2`), the films' stylesheets in Storyboard.jsx, the videos project (`LE-Cut`, `MB-Cut`, `TD-Cut` + `-Narrator`; `npm run render:le-cut` ...).

**Not done.** Nobody has looked at these films. Their rows on All storyboards are not made: `npm run gen:storyboards -- --only le-v2,mb-v2,td-v2`, the site running.

**Doubts to look at.** Learning Efficiency: the film opens on the video's screen already claimed (no page of lessons, no Claim); the audit's two trainings go to Ben R and
Leo T; in the phone the work mission may only scroll as far as its end; the History page's `.is-full` sizes are copied numbers. Mass Broadcasting: Anna F's and Leo T's
copies close by themselves; the video's row is "Storing Allergens Apart" but plays the shelving clip; "From Maria L" / "To Maria L" are the film's labels; only Carla's,
Leo's and Dan's rows are outlined on the board. Data & AI: the outline round the ten people is the whole table; History's last column runs 20 px past the edge.
Risk and Knowledge have no film yet.

## Dashboards: a state is a vertical block of three, in steps (the user, 2026-11-23; files parsed, plans built by the voice script, NOT looked at or played)

Two pictures (Data & AI's two columns outlined from their title down to the tenth lesson; Live Monitoring's one lesson outlined ACROSS the board up to Claimed), and:
"when showing any dashboard, and highlighting somethings like open, claim, closed, etc.. the highlight should be this way: first column to highlight on the left always. first
column always has a higher by 3 missions so open 3 missions higher than claim. when u go to the second column to highlight scroll down to the level u were before so in our case
3 levels down, then next column same thing 3 levels down, better if you show first column first 3 green then some random ones orange/red, same for the claimed etc.. do not
highlight horizontally, highlight vertically, and also for live monitoring highlight only missions in one person not showing the others so one person one location that you
should expand, the others keep them collapsed when saying Managers can see who is currently training then open one person for the next sentence don't make it confusing".

**THE RULE (every film that highlights a dashboard's states):**

1. **Vertical, never across, and the whole column.** ONE outline from the column's title down to the opened person's last mission. (A first version outlined the title and
   only the three missions of the step; the user, the same day, drawing the whole Open column in red on its picture: "highlight the whole thing not just three missions same
   for others". `BoardMarks` kind `column`, `stairsOf({last})`.) The three missions of a step are still what the list brings to the same level, and what is green.
2. **Left to right.** The first column highlighted is the leftmost (Open, then Claimed, then Closed At).
3. **A staircase.** ONE person is opened, the others stay collapsed; that person's missions are in steps of three, newest first: three Open, three Claimed, three Closed.
   So the first column's block is three missions higher than the second's.
4. **The list goes down three rows between two columns**, so each block is highlighted at the same level of the picture as the one before.
5. **The colors.** In a column the three highlighted timers are green; the ones under them are orange or red (how long a claimed or closed mission had waited, how long a
   closed one took). `.iq-ow .ow-timer.is-orange` is new (components/LiveOversightDemo.css).

**One place:** lib/remotion/boardCore.mjs (`stairsOf`: `step`, `union`, `scrollAt`, `marksAt`; `STAIR`) and components/remotion/BoardParts.jsx (`BoardMarks`: kinds `cells`,
`head`, `union`, `col`; `ListScroll`: a place can be `{row, level}`, and past the list's end the table itself moves; `RowsFold`: a group's rows unfolding by the clock). A
group's own row can fold too (MonitoringStage.jsx `CourseRow`, `row.folded`, additive). The three films' own copies of the scroll and the outlines are gone.

| film | before | now |
| --- | --- | --- |
| Live Monitoring | every person open, the list scrolled to Ben Rivera, the lessons in a state outlined as ROWS up to that state's column, a lesson closed while shown, no cursor | eleven people COLLAPSED, the three who are training outlined together; the cursor opens Anna Fischer: ten lessons (3 Open, 3 Claimed, 3 Closed, then Cash Drawer Setup, red since 06:10); Open block, three rows down, Claimed block, three rows down, Closed At block, then the Duration of those three; the red timer and the alert as before |
| Mass Broadcasting | every person open, the list scrolled to its end, rows outlined up to Open / Claimed / Closed At | twelve people collapsed; the cursor opens Anna Fischer during "Dashboards can monitor every announcement, live": nine announcements in steps of three; the three blocks. The band's three sentences now say which announcements, not who (their plain voice made again) |
| Data & AI | the Open and the Claimed columns outlined from their title down to the tenth lesson, both at once | a block of three in Open (lessons 1 to 3), the list three rows down, a block of three in Claimed (lessons 4 to 6); the timers colored by `TONES` |

The films' boards are their own rows now (`monitoringRows`, `broadcastRows` in the plans; the section's slides keep `MONITORING_ROWS` / `BROADCAST_ROWS`).

**Found while doing it:** Live Monitoring's narrator lines are the user's own, retyped on the page (content/storyboard/live-monitoring-v2.json): "Managers can see who is
currently training", "For each person, they can see which lessons are pending", "Which lessons are being currently performed", "And which lessons were completed", "The
execution duration of each lesson is measured to assess training efficiency by person". The plan's `NARRATION` is not what plays there.

**Not changed:** Live Oversight's film (Operations) still outlines rows up to their state's column, the CEO's way of 2026-10-20: it is the one other film this rule reaches.
Data & AI's two big blocks (the ten people, a person's ten trainings) are not states: left as they were.

**Doubts to look at:** the block is drawn 10 px inside its column and 3 px inside its rows; "who is training" is one outline round three names; Duration (the fifth sentence of
Live Monitoring) is at the LEFT of Closed At, highlighted after it on the same three rows; in Data & AI every lesson has both timers, so the staircase there is in the
highlights and the colors, not in which cells are empty; which timer is orange and which red is arbitrary (a 16-minute wait in orange).

## A retyped title sets itself; the blue label's box over the script (the user, 2026-11-24; files parse, films build, NOT run in a browser, looked at or played)

"do me a quick fix: add a way to change the blue title to top of video, something like a smaller text box above the title text box above video. add a constraint to all
first title/conclusion where if I change it it automatically adjust itself to look always same way with first letter of every word capital and return to next line when
reaching boundary, I sent you a good title reference for the best size we can follow. the best case scenario is when first sentence closely match the second and son"
(the reference: Tracking Expirations's title, "Expiration Tracking Can Be / Automated To Minimize Waste", 26 and 27 letters).

- **The titles.** `titleLines(text)` in lib/remotion/cutCore.mjs: Title Case (`titleCase`), then the words laid out in lines as equal as they can be (the least sum of the
  lines' lengths squared). How many lines: the letters over `TITLE_FIT.best` (27), rounded; two from `two` (25) letters on; one more while a line passes `max` (38). It is
  applied where a title was RETYPED: the opening title (`words.title`, in `story`) and a closing title (a sentence marked `closing`, in `finish`). The line breaks typed are
  not kept. A title nobody retyped keeps the lines its film gives it. Timing does not change (the same letters).

  | typed | shown |
  | --- | --- |
  | expiration tracking can be automated to minimize waste | Expiration Tracking Can Be / Automated To Minimize Waste |
  | Certificate Tracking And Renewal Can / Be Automated In Taskmaverick (Automated Certification's, retyped by the user) | Certificate Tracking And Renewal / Can Be Automated In Taskmaverick |
  | Taskmaverick Provides Managers / With Live Insight To Assess Training Efficacy (Live Monitoring's closing) | Taskmaverick Provides / Managers With Live Insight / To Assess Training Efficacy |

  (worked out by hand: nothing was run.)
- **The blue label.** On All videos, the script bar of a narrator's film (components/StoryboardScriptBar.jsx) has a smaller box over the script's, 46 % as wide, with the
  label of the scene the video is on, in the film's blue capitals (`.sb-av-script-label`, components/StoryboardRemotionCut.css). It is in the same 268 px room, so the page's
  layout is the same: the script's box is 84 px shorter while a scene has a label. Enter or a press elsewhere keeps it (the cut's key `<id>:kicker`, as a double-click on the
  label in the film does), Esc leaves it, emptied the film's own label is back. The opening title and a closing title have no label: no box there.
- **The script box is the title on the title's scenes (2026-11-25; files parse, NOT run in a browser, looked at or played).** Two pictures of Risk & Liability's closing
  title: "Taskmaverick automates surveys, to prevent legal liability. 2" typed in the script box, the film still showing "Taskmaverick Automates Surveys / To Prevent Legal
  Liability". The narrator and the title must say the same there. Now, on the scene of the OPENING TITLE and of a CLOSING TITLE, what is kept in the script box (a press
  elsewhere, Enter, Ctrl+Enter or the note button) is kept twice, through the page's `onCutText` as before: the narrator's line under `<id>:voice`, and the title's words
  under the title's own key (`title`, or the closing sentence's id: what the Titles tab and a double-click on the title keep). How the bar knows: its rows
  (components/StoryboardRemotionCut.jsx) say `titleKey`: `'title'` for the opening title, the sentence's id for one marked `closing`, else null; every film with a narrator
  builds them the same way, so it works on every board. The title's words are `titleOfScript(text, original)` (lib/remotion/cutCore.mjs): Title Case, laid out by
  `titleLines`, kept on lines of at most 100 letters (the film lays them out again); `''` (the key goes, the film's own title plays) when nothing is typed or the words are
  the film's own title. When the script's own line comes back (the box emptied, or typed as the script has it), the film's own title comes back too. Every other scene:
  the narrator's line only, as before. The voice is made as before (Ctrl+Enter, the note button); with the narrator's line retyped the title's words do not change the voice.
- **No full stop or comma at the end of a title's line.** No film's title shows one (every `TITLE_WORDS` and `CLOSING_WORDS`), and a narrator's line has them. So
  `titleLines` takes `.` `,` `;` `:` `…` off the end of every line once it is laid out (`LINE_END`), and a word that is only punctuation is dropped. A comma INSIDE a line
  stays ("Live, From Anywhere", "By A System, Not By Reminders"), and so do "?" and "!". It is every retyped title (the Titles tab and a double-click too); a title nobody
  retyped is not laid out by it.

  | typed in the script box | the title |
  | --- | --- |
  | Taskmaverick automates surveys, to prevent legal liability. 2 | Taskmaverick Automates Surveys / To Prevent Legal Liability. 2 |
  | Taskmaverick automates surveys to prevent legal liability | (the film's own words: the key is not kept) Taskmaverick Automates Surveys / To Prevent Legal Liability |

  (worked out by hand: nothing was run.)

## Automated Coaching: micro-training, two missions side by side (the user, 2026-11-23; the plan parses and builds, NOT looked at or played)

A picture of the four missions side by side: "here show just the middle two missions, no need for four". The scene now has Stock Shelving (its video plays) and Fire Safety
(its picture) only, 120 px apart (it was 44), centered: `MICRO_SIDE` and `MICRO` (`n` 2) in lib/remotion/coachingCut.mjs. Storage Rules (the text) and Knife Safety (the quiz)
are no longer in it. Its beats, words, voice and length are the same (88.0 s). It is the scene of the film, of 'narrator' and of 'narrator-zoom' (Variation 4, which plays);
the layout 'narrator-rows' (Variation 5) still lists the four, one under the other.

## Operations: the Training films' rules, and a narrator who says the words that are there (the user, 2026-11-23; voices made, files parsed, plans built by the voice script, NOT looked at or played)

"u see any new rules in training, like how the new phone is looking highlighting, take it all and apply it to operations, with new voiceover without changing the words there
maybe adding fillers. also add that new thing where animation speed depends on the text for that scene, do it for all operation videos".

**The narrator (all eleven films).** His lines were a casual second-person script of mine ("Here's the thing: you don't have to micro-manage your people."). They are now
**the words that are there, with fillers only**: each scene's own words in the website's narration (lib/sections/*.mjs; Increased Efficiency: the storyboard row's; where a film
added a scene, its on-screen sentence), made a spoken sentence with small words ("Managers can", "They can", "And", "Or"), the title read as written. It is how the user
retyped Live Monitoring's ("Who Is Currently Training" -> "Managers can see who is currently training") and Automated Coaching's. Each plan's `NARRATION`; 151 lines voiced.
A line too short for its scene got more filler, not other words (Live Oversight's "Or they can search by person"; Replenishing Inventory's "Data is then collected, item by
item, on all of the available items"). Nothing on screen was reworded.

**The animation's speed follows the text** already, in every narrator's film, Operations included (`FIT`, lib/remotion/cutCore.mjs: "A narrator's film follows his voice"):
nothing to add. With the new, shorter lines the films are shorter: Increased Efficiency 86.1 s (was 109.4), Improved Quality 94.5 (112.9), Live Oversight 76.0 (95.2),
Dynamic Auditing 71.9, Precision Planning 53.1, Requesting Maintenance 42.5, Requesting Support 55.9, Tracking Expirations 39.9, Replenishing Inventory 42.9, Exception
Management 35.6, Reporting & AI 39.2.

**The Training rules carried over, film by film** (seven workers at once, one a film, each in its own plan and component; the parent did the narration, the shared pieces
and the three films with no picture change):

| film | title still + yellow line with the voice | closing title (the narration's own closing words) | the product's phone | dashboards |
| --- | --- | --- | --- | --- |
| Increased Efficiency | no (its own title machinery) | no | none to convert | none |
| Improved Quality (as it plays: 'ie' + narrator; Variations 2, 3 untouched) | yes | yes | the mission in `Device`, big at the left (`MISSION_PHONE`), Anna F on its island, the words beside it; the small phone by the tablet too | not states: left |
| Live Oversight | yes | yes (`visibility`) | none | ONE location opened by the cursor (West Location, nine missions in steps of three), Open / Claimed / Closed At whole columns in steps, then Claimed By and Duration; the board is `OverviewBoard` with the film's own rows (`oversightRows`), the web app's page kept over it as a ghost for the details and the viewer |
| Precision Planning | yes | yes | none | not states |
| Dynamic Auditing | yes | yes | the audit (Anna F), the corrective mission (Carla M), the training (Ben R), each in its person's phone; swipes from the center; the tree and its camera kept | gallery: left |
| Requesting Maintenance | yes | yes | the request (Anna F) and the ticket (Carla M) in phones; the tablet at the plus kept | none |
| Requesting Support | yes | yes | the request (Anna F); the outsider's scan in the same phone, no face | its Overview only scrolls: left |
| Tracking Expirations | yes | yes | none | none |
| Replenishing Inventory | yes | yes | the Inventory Check (Anna F), the replenishment (Ben R); swipes from the center; the order's card level with the count that raised it (measured) | gallery: left |
| Exception Management | yes | yes | the cooler checklist and the audit (Anna F), the survey (Ben R); the arrow out of the phone level with the answer (measured) | none |
| Reporting & AI | yes | yes | none | not states |

- **One phone for the films with a band:** k 0.86 (345 x 688, y 28), where the bare 9:16 panel stood, the words still in the band, the person's face on its island. A
  panel takes its place in the phone with `MissionPanel`'s `left` / `top` / `scale` and the new `height` (components/sections/parts.jsx; `IN_PHONE`).
- **A closing title's lines are the narration's own**, said under the old last sentence's id; the film's short version of it (`SAYS.conclusion`) is no longer shown.
  The plain tellings' closing voice lines were made again.
- **What went with it:** Exception Management's last picture (six tickets in a grid) is gone, the art leaving before the closing title; Dynamic Auditing's cursor opens
  Ben R's training (it was Leo T's card); Live Oversight no longer scrolls to West Location.

**Not done:** Increased Efficiency's title and ending keep their own form. The rows of these films on All storyboards are the old pictures (`npm run gen:storyboards`, the
site running). Nobody has looked at any of it.

**Doubts to look at:** phones popping where a tablet or a card goes (not seen); the mission's UI is smaller in Improved Quality's phone than it was as a bare panel;
Live Oversight's hidden page must line up with the film's board for the Reports and History clicks; a ticket opened in a responder's phone before she claims it; Dynamic
Auditing's and Exception Management's measured arrows; the four-line closing title of Precision Planning.

## The mobile variation: every film as a vertical video (the user, 2026-11-23; files parse, the camera's math checked as data in node, NOT run in a browser, looked at or played)

The user, on the All videos page: "make a mobile variation (vertical videos instead of horizontal) for all the videos ... operations and training. make sure it looks
good, keep same style as horizontal video".

**What it is.** The look `remotion-mobile` (lib/storyboardVariations.mjs), on all 19 boards that have a Remotion cut: the film each board plays (the narrator's: the
same plan, words, labels, voice and seconds; the layout `narrator`) drawn as a **vertical picture, 1080 x 1920**. No film was made again and no film knows about it:
a film's frame (`CutFrame`, components/remotion/CutParts.jsx) draws itself another way when the composition is taller than it is wide (`isMobile`, `MobileFrame`).
Each board has the variation "Mobile (vertical)"; **it does not play by default** (the narrator's horizontal film still does).

| Board | its mobile variation |
|---|---|
| Increased Efficiency | v2 |
| Improved Quality, Automated Coaching | v6 |
| Reactive Training | v5 |
| the 15 others | v4 |

**The picture** (lib/remotion/mobileCore.mjs `MOBILE`; `.rc-m-*` in CutParts.css), 900 x 1600 drawn 1.2 times bigger:

- the films' own dark background;
- **a window** (y 80 to 1250, the whole width) the film is seen through. The film itself is still `.rc-stage`, 1600 x 900, with its art, its outlines, what the cut
  adds over them and its cursor, exactly as in the horizontal frame; that layer is moved and scaled by a camera. Every film measures itself against `.rc-stage`
  (its box and its width), so outlines, arrows, tags and the cursor still land where they should, whatever the camera does;
- **the words under the window** (y 1296; two lines end at 1500), as the horizontal film has them under its art: the blue label, a short line, the white words, centered, in bigger letters
  (50 px there, 60 on the video: a phone is small). Every sentence is there, also the ones the horizontal film has beside a phone. The narrator's lines roll two at a
  time as before (26 letters a line); a title that is written is put on lines of 24 letters;
- the opening and the closing titles in the middle of the picture, on lines of 20 letters, with their travelling yellow line (shorter);
- (the first version had the window from y 120 to 1110, the words at y 1150 in 44 px letters and nothing under y 1330, for a phone's own buttons and captions; the user, seeing it:
  "move the title down more and use the vertical space better". The words are now near the bottom, the window is taller, a phone can be 1.6 times the horizontal's size.)

**The camera** (`viewOf`, `measureArt`). Each picture, what is on the screen is measured (the films' named pieces, `data-cut-part`, each as much as it is seen, cut to
the windows it is in and to the film's picture; what is under the band's edge on the horizontal picture is not seen here either) and framed:

- all of it, as big as the window allows, between 0.62 and 1.6 times the horizontal video's size at 1920 (a phone fills the window; a tablet, or a phone with its
  cards, is seen whole; three phones side by side still fit);
- something too wide to be read whole (a dashboard edge to edge) is as **tall as the window**, 1.57 times the horizontal's size (573 px of the page's 1600 are seen at a time), and the camera looks at the part the
  film is about: what is outlined (`marksAt`, `boardMarksAt`) and what the cursor goes to. It moves only as far as it has to, stays where it is when nothing is pointed
  at, and starts at the page's left (a table's names).
- It follows softly (half a second of lag, `follow`): it remembers the picture before while the film plays on. A picture asked for by itself (a seek) is framed at once.

**THE DASHBOARDS ARE ZOOMED IN, AND PANNED.** The user refused a camera on the dashboard of the horizontal film ("no zoom in, keep board this size", 2026-11-20). A
1600 px page whole on a 1080 px wide vertical video has letters of 9 px, so here the page is always the same size (never zooming in and out) and the camera only goes
left and right. If that is not wanted either, the other way is the whole page small with the words bigger: `MOBILE.wide`.

**To see it.** On All videos: select a video, the inspector's dropdown, Variations, "Mobile (vertical)". Or all 19 at once:

    node scripts/mobile-variation.mjs on      (off: the narrator's horizontal films again; no word: what each board plays)

The page's screen is 16:9, so the vertical film is in its middle, 506 px wide of 1600. Comments, the script box, the Titles tab and retyping a text with a
double-click work as on the horizontal film (the text box is centered on the words).

**To render it.** In D:\Documents\Saas\videos, a composition a film, `<the narrator's>-Mobile` (`IE-Narrator-Mobile`, `IQ-Cut-Narrator-Mobile`, `LO-Cut-Narrator-Mobile` ...),
1080 x 1920: `npm run render:lo-cut-narrator-mobile` and so on. **Always with `--concurrency=1`** (the scripts and the page's Export button have it,
`mobileRender` in lib/remotion/cuts.mjs): the camera follows from one picture to the next, so the pictures must be drawn in order; with several tabs each one has its
own camera and the film shakes. It is slower.

**The two lines of a narrator's sentence were drawn on each other** (the user's picture, the same day: "there is a weird thing when there is two lines"): `Lines` got a prop named
`line` for the line's height, and its lines are mapped with a `line` of their own, which hid it: a line's place was a number times an object. It is `lineH` now. THE HORIZONTAL
FILMS HAD THE SAME FAULT from the moment the mobile frame was written until this fix (the same component).

**Doubts to look at** (the user has seen one picture of it; I have seen none):

- a dashboard shows only a third of its width at a time;
- art that is wider than tall leaves room over and under it (it is as wide as the picture already);
- the camera moving every time something pops in (a card, an avatar): it is damped, but a scene where many small things come one after the other may look restless;
- a phone with cards at its right is seen smaller than a phone alone, so the phone's size changes within a scene;
- on a dashboard, the names at the left are out of the picture while a column at the right is looked at;
- Increased Efficiency's pictures of the team (the wall tablet, the phones): the camera frames the pieces over the picture, not the picture;
- the cursor comes into the picture from under the film's bottom edge (its place by the words is not in the film's layer here);
- the opening title is in the picture's middle, over the place the film will be: fine as long as the film's art is not there yet, as in the horizontal film.

### The second round (the user, 2026-11-23, with a picture of the vertical Reactive Training and two of their own design; files parse, NOT run in a browser, looked at or played)

"when avatars are on the right of the mission like in screenshot, put them on top to use space. don't scroll down in mobile in dashboard since we have the vertical space. but I
would love a different dashboard version in mobile (changing a name in horizontal version should change the vertical only the space usage is different), so like all dashboard have
a smaller version where we use vertical space more like what I sent, like clean and clear like what I sent, maybe first show a desktop with the dashboard view then morph it into
something smaller that has what we need like what I sent".

**A film can know it is the mobile one**: `isMobile(useVideoConfig())` in its component (lib/remotion/mobileCore.mjs). The plan does not change: the same seconds, words and voice.

**Avatars over their mission (Reactive Training only so far).** components/remotion/ReactiveCut.jsx `OVER`, `.rc-rt-face.is-over`: in the mobile film a mission's person is the
avatar and its name in one line, 40 px, standing OVER its card at its left, with 52 px of room over each card: the three cards are that much further apart, the pile's three faces
are a row over the pile, the second Fail's card is that much lower, and the room goes down to the phone's bottom. Nothing is at the cards' right any more, so the picture is narrower
and the camera shows it bigger. The horizontal film's numbers are untouched (`mobile` false). **Mass Broadcasting's faces are still at the right of its copies** (its places are in
its plan, the five copies have no room between them: to do).

**The smaller dashboard: components/remotion/CompactBoard.jsx (`.mcb-*`, CompactBoard.css).** The Overview's board (`OverviewBoard`, components/sections/MonitoringStage.jsx) draws
it instead of itself when it is in a mobile film: the mobile frame gives a context (`CompactBoardContext`: the columns the film is about, `boardOf` in CutParts.jsx: every column its
outlines or its cursor name, over the whole film); anywhere else the context is null and the board is as it always was.

- **The card**, the user's picture: white, round corners, the logo and the board's name, a bold header with the blue line, big rows (66 px), thin gray lines, the timers as big
  pills in the product's colors, a group's totals in orange. Beside the names ONLY the columns the film is about (three at least, filled with Open / Claimed / Duration; four at
  most), in the board's own order. 860 px wide: the picture's width. **The same rows and the same column names as the horizontal board, given by the same film**: a name changed
  there is changed here.
- **No scroll**: the card shows 14 rows, so the opened person's missions are all there; `ListScroll` does nothing in a mobile film and each column is outlined where it is.
- **The desktop first**: the board itself, whole, on a flat black monitor, for 1.5 s; then it grows and fades as the card comes in (0.8 s). By the clock from the first picture the
  board is in; a board that is whole on its first picture was reached by a seek and is the card at once.
- What a film outlines or presses is found in the card (it has the board's own marks and is before the desktop in the page). While only the desktop is seen the card is not laid
  out, so nothing is outlined yet. What was under the board's white page (the page or the cards before it) fades as the board comes, since a card does not cover it.
- The card is taller than the film's 900 px picture: while one is there the film's layer is seen down to `MOBILE.tall` (1140).

| Film | its dashboard in the mobile film |
|---|---|
| Live Monitoring | the card: Open, Claimed, Duration, Closed At |
| Mass Broadcasting | the card: Open, Claimed, Closed At |
| Data & AI (Training) | History: the card (Open, Claimed, Duration); its Reports list and Training Summary: the desktop page, panned |
| Live Oversight | the desktop board, panned and still scrolled (`mobileBoard: false`: its clicks are on a page laid over the board at the desktop's places) |
| Precision Planning, Automated Coaching (the Timeline), Reporting & AI, Automated Certification, Learning Efficiency (History), Improved Quality and Dynamic Auditing (the web report) | the desktop page, panned: NOT DONE. Each is another component (a timeline of days, a report tree, a list of certificates): each needs a card of its own, as the user's second picture is for the timeline |

**The card, made again the same day** (the user, with a picture of the first card and one of the real dashboard's tree: "most dashboard didn't change, I only saw what I sent over,
and it doesn't look like what I want, it looks crammed, closed say close.. why? name is too long, and the orange there is not like real dashboardd, real dashboard has blue with L
shapes"):

- the first card gave the names 332 px and each of four columns 132: "Closed At" was cut to "Close..." by the header's own dots, and the pills filled their columns. Now each
  column has 180 px (up to three) or 145 (four) and the names what is left (320 or 280); a header is never cut; a name too long for its column goes on a second line instead of
  being cut;
- rows of 72 px (66), 13 of them;
- **the tree is the real dashboard's, not the timeline picture's orange**: a blue square (#1271b7) with a white arrow at a group, a thin gray line down from it, an L into each
  row under it; a group's row is pale blue, its name dark, its totals the board's brown (#bd4b00). RULE: a card is the user's layout (round, roomy, few columns, big pills) with
  THE REAL PRODUCT'S own parts inside it;
- "most dashboards didn't change": only the Overview board has a card (the table above). The others are still to do, one component at a time.

**The card, a third time** (the user, of the second: "still needs work it's hard to see, there is things like the number in front of name should be removed, the last mission
should be claimed and closed on both H AND V, the font used is not like desktop version, desktop version looks cleaner and bolder, do not change font"):

- **the desktop board's own font and weights**: Poppins, medium, 22 px (the desktop's 13 px, 1.7 times), the timers semibold with figures of one width. It was Inter, regular,
  19 px. RULE: never another font in a card than the page it stands for;
- no number in front of a name;
- **three columns at a time** beside the names, 190 px each (the names have 290), so the pills have room. Live Monitoring is about four: Open, Claimed, Duration first; just
  before the film outlines Closed At the columns become Claimed, Duration, Closed At (a short fade of the columns only), and Open comes back for the timer that waited too
  long (`compactShows`; `boardOf` gives when each column is outlined);
- **Live Monitoring's last mission, Cash Drawer Setup, is claimed and closed** (lib/remotion/monitoringCut.mjs `LESSONS`: the film's own rows, so both the horizontal and the
  vertical film): Open 01:32:40, red (it waited too long: still what the film outlines for the alert), Claimed 00:41:05, Duration 02:13:45, Closed At 08:24 AM; Anna Fischer's
  Open total is 3. It was still Open, with a dash under Claimed and Closed At in the last row of the outlined columns. The card that follows the board (the lesson on its own
  card with a red timer, raising the Performance Delays ticket) still shows it as it was when the alert was raised, from 01:32:40.

**Short names, one line each** (the user, with a picture of the third card's names, half of them on two lines: "can you make these names smaller for one line on all of
course"; checked as data, NOT looked at). The names themselves are shorter, in the films' own rows, so the horizontal and the vertical film have the same ones:

- Live Monitoring (lib/remotion/monitoringCut.mjs `LESSONS`): Allergens, Upselling, Food Storage, Complaints, Handwashing, Drawer Setup (it was Cash Drawer Setup: also on
  the lesson's card and in the ticket's words); Knife Safety, Lifting Safely, Fire Exit Drill, Greeting Guests were short enough;
- Mass Broadcasting (lib/remotion/broadcastCut.mjs `SENT`): Parking Changes, Uniform Policy, Schedule Change, Closing Routine, Delivery Times, Shelving Rules, Hand Hygiene;
- Data & AI's History (components/sections/TrainingDataStage.jsx `RUNS`, the section's own: its slides too when they are captured again): Handwashing, Hygiene,
  Contamination, Sanitizing, Temperatures, Allergens, Food Storage;
- a name that is the product's own, or a film's own on its cards, keeps it and says a `short` one that ONLY THE CARD shows: "Organization Missions" is "Missions", "Food
  Safety Course" is "Food Safety", the announcement "New Allergen Policy" is "Allergen Policy".

RULE: on the card a lesson's name has room for about 15 letters (an announcement's, right under its person, 17; a group's 13): keep a new name that short, or give its row a `short`.

**The desktop came back in the middle of a scene** (the user, with a picture of it at Live Monitoring's "Delay alerts": "sometimes I see this, please fix it I don't wanna see
it"). The intro was counted from the first picture the board was in and kept while it stayed mounted: going BACK into the film from after the board, while it was fading out,
was taken for its coming in, and the desktop showed again. It is now by the film's clock only: `boardOf` (CutParts.jsx) finds the sentence in which the film first outlines
something on its board (`intro`), the mobile frame gives the card the seconds since then (`age`), and the desktop is seen for the first second of them (then 0.6 s of change),
never again. The same picture however it is reached. Live Monitoring: introduced at 4.1 s, the card from 5.7; Mass Broadcasting: 27.6, 29.2; Data & AI: 12.5, 14.1.

**Doubts to look at:** the card's look against the user's picture (the first three seen by the user, the fourth by nobody); the 2.3 s before the card is there, during which the first outline of a scene is not drawn; four
columns beside the names (Live Monitoring) leave 332 px for a name; "Closed At" shows the time only; the avatars' line over a card against the arrow that comes into that card.

### The mobile stage: a film laid out for the vertical picture, a camera that never moves (the user, 2026-11-23; files parse, places checked as data, NOT looked at or played)

The user, of the vertical films, Live Monitoring "the best video so far in mobile": "when you go to a different scene, it's like you zoom in on something, then you zoom out, then
you move left ... I don't want that. ... when you highlight drawer setup, I want you to highlight the whole mission ... from drawer setup to the red timer, orange timer, and the
dark gray timer. Then ... just like you change to the drawer setup mission with the ticket in a view that doesn't zoom in and zoom out whatsoever ... don't show it to the right,
show it at the bottom ... the drawer setup on top, then the tickets on the bottom. And I want you to do that for all the videos. So basically once you've done with the live
monitoring, I will check it out, then you can do the same thing for all the videos where you have to use the vertical space instead of just using the horizontal one, so that if a
mission ... is on the right in the desktop version ... move it down".

**THE RULE FOR EVERY MOBILE FILM FROM NOW ON.** The camera that follows what is on the screen (`measureArt`, `viewOf`) is what a film gets by default, and it moves at every
change of scene. A film that is LAID OUT FOR THE VERTICAL PICTURE does not have it:

- its component knows it is the mobile one (`isMobile(useVideoConfig())`) and puts `<MobileBox/>` (components/remotion/CutParts.jsx) in its art: the MOBILE STAGE, a box of the
  film's own space, 860 x 1100 at (370, 6) (`MOBILE.frame`, lib/remotion/mobileCore.mjs): as wide as the picture, taller than the film's 900. The camera looks at that box and at
  nothing else: IT NEVER MOVES;
- every scene is placed inside that box, ONE THING UNDER THE OTHER: what the horizontal film puts at the right of a thing (what it raises, with an arrow to the right) is UNDER it,
  the arrow going down (`ArrowDown`, components/remotion/SectionParts.jsx); a scene changes where it stands (a fade), nothing slides off to a side;
- the plan is not touched: the same seconds, words and voice; only where things are, in the component.

**Live Monitoring is the first** (components/remotion/MonitoringCut.jsx `STACK`): the board is its card (CompactBoard), which no longer goes off to the left: it fades where it is
as the lesson's card comes in its place, at the top of the stage, 2.1 times the board's size (698 x 270 on the picture); the Performance Delays ticket pops under it (698 x 485), the
arrow going down between them. **The lesson that waited too long is outlined as the WHOLE ROW** on the card (its name and its three timers: `row.openTarget` is on the row there,
on the Open timer on the desktop board).

**NEXT, once the user has looked at Live Monitoring: every other film the same way** (their words: "I want you to check out everything. I want you to make sure everything looks
good"): go through each film scene by scene, put it in the mobile stage, move what is at the right down.

### Every film in the mobile stage (2026-11-23, after the user's "Yes, do the rest", "all videos!"; every file parses, every plan builds, placements checked as numbers by each film's own check; NOT run in a browser, looked at or played by anyone)

All 19 films now put `<MobileBox/>` in their art when the picture is vertical: the camera never moves in any of them. Each was laid out scene by scene by its own agent from one
brief (the rules above); the horizontal films, the plans' seconds, words and voices are untouched (every change is behind `mobile`; a few stages and two plans only gained `export`s;
Live Oversight's plan lost `mobileBoard: false`). What the lines above say about a camera that pans a desktop page, about Mass Broadcasting's faces at the right and about Live
Oversight keeping its desktop board is over.

| Film | The mobile layout, in short | Its own files |
|---|---|---|
| Increased Efficiency | the four missions as one column of big cards; the tablet as wide as the stage; where the horizontal camera went closer, the Claimed and Closed missions are LIFTED out as two columns while the tablet fades; the team a row over the tablet; the two pictures as vertical cuts; the last board as two columns, Closed under Claimed | `EfficiencyRedoMobile.mjs` (`CROPS`, `FLOATS`, `TEAM`, `LIFT`, `LANE`) |
| Improved Quality | the tablet as wide as the stage; the mission's phone taking the stage (513 x 1024); the ratings one under the other, the purple lines straight down; Business Proofs: the phone REPLACES the tablet; the web report as a card with its photos | `QualityCut.jsx` (`MOB`, `RATE`, `ReportCard`, `.rc-iqm-*`) |
| Live Oversight | a small bar of the page's tabs over every card (Overview / Reports, History / Running: what the cursor presses); the Team Board as the approved card; mission details, the viewer, the Data Board, History and the Usage Report (a photo grid for the gallery) as cards | `OversightMobile.jsx|css` (`.lom-*`) |
| Dynamic Auditing | tablet; phone alone; then the phone smaller at the top with the corrective mission under it; three sections stacked; the follow-up audit and its two trainings one under the other; the gallery as a card | `AuditingCut.jsx` (`.rc-ad-m-*`) |
| Precision Planning | its timeline as a card: names 300 px and EIGHT hours (09 AM to 04 PM; `HOURS_SHOWN`: the user's picture has six), rows unfolding, never scrolled | `PlanningCard.jsx|css` (`.mplan-*`) |
| Reporting & AI | its report as a card (Name, Posted, Closed, Closed %), the statements box under the mission, the photo / video viewer over the card | `ReportingCard.jsx|css` (`.mrep-*`) |
| Requesting Maintenance, Requesting Support | section, tablet as wide as the stage, phone alone, then the phone at the top (it SHRINKS to make room) with the ticket under it, the escalation under the ticket, Open / Claimed / Closed stacked with the ticket going down; Support's QR card as a portrait, its sign over its package, its dashboard as a card | `requestMobile.mjs`, `SupportBoardCard.jsx` |
| Tracking Expirations | the Open section as one column of five cards; then the item alone on top, its alert ticket under it | `ExpirationsCut.jsx` |
| Replenishing Inventory | section, phone alone, phone at the top (another size, changed by a fade) with the mission under it, the escalation under the mission, the tablet, the web report as a card with photos | `InventoryWebCard.jsx` |
| Exception Management | one fixed stack for every cause: the cause (a phone or its card) at the top, one arrow down, the manager's section and its alert ticket under | `ExceptionsCut.jsx` |
| Automated Coaching | three phones in a row (small), Anna F's phone taking the stage (a cross-fade, not a growth), the Timeline as a card (9 days, then Ben R's 11 lesson days), micro-training as two tiles one under the other | `CoachingTimeCard.jsx|css` (`.rc-cot-*`) |
| Reactive Training, Dynamic Testing | ONE arrangement for both: the phone at the top at its own size (401 x 800), what its answers raise in a row under it, purple lines out of the phone's bottom edge (no longer out of each answer), each person over their card; Reactive's quiz with the phone alone (`SOLO_QUIZ`); Testing's three people one under the other over their decks | `phoneStackMobile.mjs`, `MobilePhoneStack.jsx` |
| Live Monitoring | (the model, above) | `MonitoringCut.jsx` (`STACK`) |
| Automated Certification | the certificate with its mission under it; the phone taking the stage for the upload; the Certifications page as a card that folds to three rows while the phone stands UNDER it; the people's list as a card | `CertificationCompact.jsx` (`.rc-cem-*`) |
| Learning Efficiency | the phone taking the stage; History as a card with the lesson's side window as a sheet in it; the trees one under the other; the tablet; the certificate over its refresher | `LearningBoard.jsx|css` (`.rc-le-hb-*`) |
| Mass Broadcasting | the announcement at the top, its five copies under it two a row, each person over their card, the lines going down; the phone taking the stage; the two late copies over their ticket; the Personal Board as the approved card (its intro counted from its coming: `BoardFrom`) | `BroadcastCut.jsx` (`MB`, `TreeMobile`) |
| Data & AI | the Reports list as a card with its side panel as a sheet; the Training Summary as a card; History as the approved card | `TrainingDataCompact.jsx|css` (`.tdc-*`) |

**What the films did NOT do the same way (to settle once seen):** making room under a phone is a SHRINK in Maintenance, Support and Auditing (it may read as the zoom-out the user
refused), a fade to another size in Inventory, a constant size in Reactive / Testing / Exceptions. The desktop-first moment is between 0.4 and 1.25 s depending on when a film's
first outline or click comes. Several cards have short names of their own (`short`, card only). Name widths are estimates in most films (measured from the font file in Planning and
Reporting only). Tablet scenes leave about 240 px empty over and under the tablet (it is as wide as the stage).

**One thing changed for all of them afterwards:** the cursor came into a mobile film at (560, 790), a point in the middle of the art there; it now comes in from under the stage's
bottom edge (`spotAt`, CutParts.jsx). Improved Quality has its own entry (`mobileCursor`).

### After the films were laid out: Reactive Training's comments, arrows out of the answers, "Spanish" (2026-11-23 / 24; every file parses, plans build, NOT looked at or played)

**Reactive Training, from its open comments, in the desktop and the mobile film** (the user: "fix reactive training based on the comments there for both mobile andesktop"). The
comments: on Variation 3, "LAND on the text" (the notice scene); on Variation 4, "show two missions per answer" (the first Fail) and "show two missions here too" (the second).
lib/remotion/reactiveCut.mjs, components/remotion/ReactiveCut.jsx:

- **TWO lessons per Fail** in every layout (it was three, then one: "3 then maybe 1" of 2026-11-20 is over): Workplace Safety for Ben R and Carla M; Fire Safety for Leo T and
  Dan K. Leo T's is still the one that opens in the phone. A card a person, one at a time; each pair outlined as one (`lessons-hinges`, `lessons-extinguishers`). The survey's
  answer still raises one lesson (nobody asked).
  - desktop 'narrator': the first pair one under the other, the first level with its Fail; it folds into a pile; the second pair pops under the pile, its arrow forking;
  - desktop 'narrator-alone': the first pair fades, the audit goes up, the second pair stands there, Leo T's level with the Fail;
  - mobile: each pair takes the row's two places under the phone; at the second Fail the first pair fades where it stands and the second takes the same places.
- **The hand lands on the written notice**: after Claim it goes with the sliding screen to the text (a `point` on `lesson-notice-text`), a moment before the outline, then leaves
  and comes back for the swipe.
- The film's length did not change with the narrator (35.96 s); no voice to make. The comments are still open (nobody has seen it); the row rt-v2 will get new piece keys for
  the second pair at its next capture.

**IN A MOBILE FILM AN ARROW COMES OUT OF THE ANSWER, NOT OUT OF THE PHONE** (the user: "also make sure arrow coming out of the answer not the phone", "in mobile version",
"applies to any video has arrow coming out of answers in desktop"). Wherever the horizontal film draws an arrow out of an answer, the mobile one starts it at that answer's own
height (measured on the DOM each picture, kept inside the page's window), takes it out of the phone through the nearer side, down beside the phone, to what it raised under the
phone:

| Film | Its mobile arrows |
|---|---|
| Reactive Training, Dynamic Testing | `AnswerArrow` (components/remotion/MobilePhoneStack.jsx): each Fail / wrong answer, the survey's answer, the right answer's to "No Training Needed". The first card of a row is now at the RIGHT, under its own line; Dynamic Testing's two lessons swapped places for that (`testingMobile`) |
| Replenishing Inventory | out of the count field, down the phone's left, to the Replenish mission (`AnswerArrow`, InventoryCut.jsx) |
| Exception Management | out of each phone cause's answer, round the section's tab, into the ticket's side (`Bends`, ExceptionsCut.jsx) |
| Dynamic Auditing | already so: out of the phone level with the Yes |
| Requesting Maintenance, Requesting Support | NOT changed: their desktop arrow leaves the phone at a fixed height, not from an answer |

**"Spanish" over the Spanish text** (the user, with a picture of Automated Coaching's translated lesson: "write spanish above the spanish text"): a text lesson can say its
language (`l.lang`, `LessonScreen` in SectionParts.jsx: a small blue label over the text, `.rc-lsn-said`); Automated Coaching's says "Spanish" once it is translated
(lib/remotion/coachingCut.mjs); both films.

**The landing page (Training then Operations, five films each) and an introduction film** were asked for the same evening: the next section.

## The landing page plays the films, and the introduction film (the user, 2026-11-23; files parse, the plan builds in node, NOT run in a browser, built, looked at or played)

The user: "work on main website to show operations and training with just 5 first videos, so edit badges and how everything looks to match what we have, put training then
operations under it, also make an introduction video to taskmaverick just one 1-2 mins video talks about taskmaverick intro starting the talk about how taskmaverick helps in
training and everything else, stay on the same video style and tone as we have already and talk like to the viewer's problems and our solution, make it using remotion of
course, clean it up".

### The landing page

The reel (`/`, `/demo`) is now: **the introduction film, then Training's first five films, then Operations' first five**, one snap page a film:

| Group | Films (the storyboard board each plays) |
| --- | --- |
| Introduction | Taskmaverick's introduction (`taskmaverick-intro`) |
| Training | Automated Coaching, Reactive Training, Dynamic Testing, Live Monitoring, Automated Certification |
| Operations | Increased Efficiency, Improved Quality, Live Oversight, Precision Planning, Dynamic Auditing |

- **The data is one file, `lib/chapters.js`**: `GROUPS` (their order), `PHILOSOPHY` (the home page: it keeps that id, the navbar's Home button and the saved content use it; it
  now carries the introduction film) and `CHAPTERS` (`group`, `title` = the film's name, `film` = its board, `heroTitle` = the film's title as a fallback, two badges). The
  outline (`lib/landingOutline.js`: the sidebar, the mobile selector) is made from the chapters, so the two cannot drift. The 27 chapters of the old plan (Risk, Knowledge, the
  rest of Operations and Training, from 2393.xlsx) are no longer in the file: they are in git history; a section comes back by adding a chapter in its group.
- **The badges match the films**: a page's two badges are two of its film's own labels with their sentences (Automated Coaching: "Automated Assignments", "Confirm
  Learning"; ...). The heading over each frame (`ReelHead`: the group as the blue label, a thin line, the film's name, "2 / 5") and the poster in the frame are drawn in
  the films' look: their dark background, the label blue, white Montserrat, the yellow line (`--film-*` in `:root`, `.lf-*` in `app/globals.css`).
  **The badges keep the page's own colors** (the user, the same evening, of a first version that put them on the films' dark: "remove black background from badges, keep
  them as they were in terms of color"): the soft green and soft blue tinted plates with their matching icon chips and ink text, as before; only their words are set as a
  film sets them (the title as an uppercase, letter-spaced Montserrat label over its sentence). Written, NOT looked at.
- **How a film is shown: Remotion's Player with the film's own plan, loaded on demand** (`components/LandingFilm.jsx`). Not MP4 files: only two films were ever rendered
  (`D:\Documents\Saas\videos\out`), the films are still being retyped, and the Player plays the words as they are saved, with the voice. To keep the page light nothing of a
  film is loaded with the page: the frame is a POSTER made of text until Play is pressed (the film's title, read on the server from the plan: `lib/landingFilmData.mjs`,
  `app/page.jsx`); Play loads the Player and that one film (`components/landingFilmLoaders.js`: one chunk a film) and starts it. One film plays at a time, and a film stops
  when its page is scrolled away. **A rendered MP4 can stand in for a film**: set the chapter's `src` (the admin editor's video button) and the page plays the file
  (`components/ReelMedia.jsx` says the order).
- **Which telling**: the narrator's film, horizontal (`layout` 'narrator', or the board's own narrator variation when that is the one it plays on All videos); a board that is
  playing its vertical film or an older telling on All videos does not change the landing page. The page is prerendered, so **the deployed site shows the words that were
  COMMITTED in `content/storyboard/`**.
- **Saved landing content has a version** (`LANDING_VERSION` 2, `lib/landingDefaults.js`): `content/landing.local.json` made for the old 27-chapter page is ignored by
  `/api/landing-content` (the file is left as it is), so the dev server shows the new page.
- Cleaned up with it: the reels' two copies of the frame's logic are one (`ReelMedia`), the mobile reel uses the shared corner Play, the coded scenes and their imports are out
  of the reels (no chapter has one any more; the scenes themselves stay for the pages that use them), unused exports are gone (`VIDEO_SRC`, `VIDEO_POSTER`,
  `LANDING_CHAPTERS`, `OUTLINE_ITEM_COUNT`).
- New strings go through `t()`; "Introduction", "Training", "Operations" and the loading messages are in the Spanish and Arabic UI dictionaries; the films' names, titles and
  badges fall back to English, as the old chapters' did.

### The introduction film

`lib/remotion/introCut.mjs` (the plan) + `components/remotion/IntroCut.jsx` (+ `.css`, `.rc-intro-*`), registered as `taskmaverick-intro` (`CUTS`, `CUT_COMPONENTS`,
`VOICED_BOARDS`; cut id `TM-Intro`). It is NOT a storyboard board: it has no slides and is not on the All videos page; it plays on the landing page. About 61 s told without the
narrator, about 71 s with him (by the letters' estimate: its voice is not made yet).

- **Told as the section films are**: the title there from the first frame with the yellow line travelling under it, sliding words (a label, two short lines), one speed, the
  cursor does what is done, a closing title. Every piece is the films' own (the phone and a Media mission paged inside it, a section's tab, cards, arrows, the avatar that takes
  a card, the dashboards' board and column outline); nothing was drawn for it.
- **Its voice talks to the viewer** (the request; the other films' narrator never says "you"): each scene's line is TWO short sentences, the viewer's problem in the second
  person, then the answer in the films' hand ("can be", third person, about ten everyday words). The title still says what should be and is read as written; the closing title
  is "Taskmaverick Trains And Guides Teams / So You Can Run Your Business". In the narrator's film a short action waits for the second sentence (`answerAt`).
- **Training first, then operations**:

| Scene | Label | The narrator |
| --- | --- | --- |
| title | | Teams Should Be Trained And Guided By A System, Not By Reminders |
| lessons | Daily micro-training | Long training sessions take your team away from work. Short lessons can be sent to each phone instead, a few minutes a day |
| confirm | Confirmed learning | You cannot tell if a lesson was understood. A short quiz can be required, to confirm it lesson by lesson |
| correct | Automatic correction | The same mistakes keep coming back. A failed audit item can trigger the right lesson, automatically |
| guided | Self-guided teams | Your team waits to be told what to do. Work can be posted for everyone to see, exactly when it is due |
| owned | Clear ownership | You never know who did what. Each mission can be claimed and closed by name, and its time is measured |
| alerts | Instant alerts | Problems reach you when it is too late. A delay can raise an alert ticket, the moment it happens |
| live | Live oversight | You cannot be in every location at once. Live dashboards can show every team at work, from anywhere |
| conclusion | | Taskmaverick trains and guides your team, so you can run your business. |

- **The mobile film** is laid out in the mobile stage (`MobileBox`, `TALL` in IntroCut.jsx): the phone by itself 1040 px tall; a thing and what it raises one under the other
  with the arrow going down; the Open section twice the board's size; the three sections stacked, the mission going down from one to the next; the dashboard draws its smaller
  card by itself.
- **Its words are in the plan** (`SAYS`, `NARRATION`): there is no board to retype them on.

### What to run (nothing here was run, built or looked at)

- `npm run build` (the landing page is a server component that reads files now).
- The intro's voice: `npm run gen:voice -- --video taskmaverick-intro --layout narrator` (the film told without him: `--layout plain`).
- Its MP4, in `D:\Documents\Saas\videos`: `npm run render:tm-intro-narrator` (also `render:tm-intro`, `render:tm-intro-narrator-mobile`).
- Not done: the vertical films on the mobile reel (it plays the horizontal film in its 16:9 frame); translations of the films' names and badges; a storyboard row for the
  introduction.

**The introduction film has its voice** (the user, 2026-11-24: "introduction video is not good, since it needs to have sound"): `node scripts/generate-voice.mjs --video taskmaverick-intro --layout narrator` was run: nine lines, `public/tts/cuts/TM-Intro-Narrator/` and `lib/remotion/cutVoiceAudio.mjs` (a copy in the videos project). The narrated film is 62.8 s with it (70.8 s by the estimate). Not played or listened to by Claude. The deployed site has the sound only once those files are committed.

**The second line is filled before the lines go up, in every film; the voice is fetched ahead** (the user, 2026-11-24: "still not played same moment as title, also fix something on all videos in title, the second line doesn't show until last sentence it shouldn't be the case, fill the second line before it goes up always"; files parse, the lines' places checked as data, NOT looked at or listened to). (1) `Lines` (components/remotion/CutParts.jsx): the narrator's first line is said in the upper place, the second in the LOWER place, and the lines go up one only when the voice gets to a line that has no place yet (the third, then each one after), the new line being said in the lower place; they went up as soon as the voice got to the second line, so the lower place stayed empty until the last line. (2) The voice: a line's file was asked for when its second came; `CutVoice` now fetches every line when the film is there (Remotion `prefetch`, in a Player only), and the landing page gets a film ready (its chunks and its voice: components/remotion/warmVoice.js, an effect in components/LandingFilm.jsx) as its frame comes near the screen, so Play starts at once. MY READING of "not played same moment as title": the voice came late after the title was shown; if the user meant the 0.74 s between a blue label and its voice (every film has it: `SLIDE.in + SLIDE.lead`), that is not changed.

## A fullscreen button on the videos of All videos (the user, 2026-11-23; files parse, NOT run in a browser or looked at)

The user: "add fullscreen button to videos in storyboard", then "even for mobile".

Every video of `/storyboard?video=all-videos` has a **fullscreen button at the end of its bar**, after the clock: a board's Remotion film (its mobile variation, the
vertical film, too) and a stitched video. One piece for both: `components/StoryboardFullscreen.jsx` (`useVideoFullscreen`, `FullscreenButton`), the look in
`components/Storyboard.css` (`.sb-pl-full`, `.sb-pl-bar.has-full`, `.sb-av-fs`).

- **What goes fullscreen** is `.sb-av-fs`, a box round the video's picture and its bar (a plain block on the page: nothing moved). In fullscreen it is black; the picture
  keeps its 1600 x 900 world px and is put in the middle, SCALED to fit the screen (`--sb-fs-k`), so a click's point, the pins and a text being retyped are measured as at
  any zoom of the board.
- **A vertical film** ("even for mobile"): what must fit is the film alone (506 x 900 of the picture), not the 16:9 box it stands in: on a wide screen it is as tall as the
  screen, on a phone held upright it fills it.
- **The bar** is laid over the picture's bottom, 0.3 times its size (its world px are made for the far-away board), and is there only while the pointer moves; 2.5 s after
  the last move it goes, the cursor with it. A click on the picture plays or pauses, **Space** too; **Esc** leaves, the button too; a right-click leaves as well (the page's
  menu is on the page). The wheel does not reach the board under it. The narrator's script box is not shown in fullscreen.
- No button where the browser has no fullscreen for a page's element (an iPhone).
- Not done: the players on the boards themselves (`StoryboardPlayer.jsx`: a run's video, a line of videos); the boards are out of the menu for now.

**On a phone held upright the landing page plays the vertical films** (the user, 2026-11-24: "add mobile vertical video variation version to work on website on mobiles", then, with a picture of the page 506 px wide still showing the horizontal film: "U don't find it"; files parse, NOT looked at): components/LandingFilm.jsx gives the Player a 1080 x 1920 picture when `(max-width: 640px) and (orientation: portrait)` matches (`usePhone`, `PHONE`, `TALL`), so every film draws its own mobile layout; app/globals.css, on the SAME media query, makes the film's frame (its wrapper, where the corner Play button hangs) a 9:16 box, centered, and the poster's words bigger. Change the query in both places together. **How tall the frame is on the phone reel** (`--lf-tall`; written, NOT looked at): a reel page there is exactly one screen (the screen less the nav and the pinned selector), and under the frame it holds the two badges (about 160 px), the "Cases by Industry" link (39), two gaps and its padding: 272 px in all. The frame is what the page has left (`100dvh - nav - selector - 272px`), never more than 58% of the screen nor less than 220 px: about 260 to 350 px tall, 145 to 195 px wide, on today's phones. With 58% alone (the first version) the badges and the link ran out of the page into the next one. The heading over the frame is not shown there (the pinned selector names the section and the film). **The poster in that narrow frame**: the title's lines run on as one text, broken where the box ends in lines of nearly the same length (`text-wrap: balance`; a word wider than the box breaks), the label's letters are closer. The film itself is small inline: its bigger view is the Player's fullscreen button, which an iPhone does not have (no fullscreen for a page's element there).

**The comments that were done are removed** (the user, 2026-11-24: "remove all comments in the videos, comments that already done, if not done yet, tell me"): 35 of the 37 comments on the boards, each one built according to this guide (Automated Certification v3: 4; Automated Coaching v3: 9, v4: 5; Increased Efficiency: the five marked done on its slide videos, and Variation 6's four, built as Variation 7; Reactive Training v3: 5, v4: 2; Requesting Maintenance v2: 1). Each board was backed up first (`content/storyboard/backups/`, 2026-11-24T00-08). Removed through the boards' own store and `removeVideoComment` (the command line cannot name a Remotion cut's video nor reach a variation that does not play). TWO ARE LEFT, NOT DONE: Increased Efficiency Variation 7, 6.5 s, "SLOW DOWN POSTING MISSIONS"; Increased Efficiency Variation 4, 40.7 s, "or to teams on team board" (a film that no longer plays).

(The last two comments were removed too, at the user's word: "no remove the other two too". They were NOT built: "SLOW DOWN POSTING MISSIONS" (Increased Efficiency, Variation 7, 6.5 s) and "or to teams on team board" (Variation 4, 40.7 s). The backups of 2026-11-24T00-08 hold them.)

## Risk and Knowledge have their films, horizontal and vertical (the user, 2026-11-24; voices made, files parse, plans build, NOT run in a browser, looked at or played)

"now do risk and knowledge and do their mobile version". The seven boards of Risk and Knowledge that had no film have one now, so **all 26 section boards have a Remotion
film** (plus the introduction film). Each is told as the Training films are (lib/remotion/sectionCore.mjs is the style, Learning Efficiency and Live Monitoring were the
models), in the hand of Automated Coaching's words, and each was written WITH its vertical layout from the start (the mobile stage: `MobileBox`, one thing under the other,
never a camera). On each board: Variation 2 (the look `remotion`, kept), Variation 3 (`remotion-narrator`, **which plays**) and "Mobile (vertical)" (v4, `remotion-mobile`,
kept). Both voices are made. Written by seven workers at once, one a film, each inside its own plan, component, stylesheet and its own section's stage (additive props only);
registered by one more worker afterwards.

| board | cut | plan, component (prefix) | the mobile film's own pieces | with the narrator | without |
| --- | --- | --- | --- | --- | --- |
| `risk-liability-v2` | `RK-Cut` | riskCut.mjs, RiskCut.jsx (`.rc-rk-*`) | RiskRecordsCard.jsx | 38.5 s | 52.7 s |
| `meal-rest-breaks-v2` | `BK-Cut` | breaksCut.mjs, BreaksCut.jsx (`.rc-bk-*`) | BreaksReportCard.jsx, CompactBoard | 52.7 s | 67.3 s |
| `prediction-ai-v2` | `PA-Cut` | predictionCut.mjs, PredictionCut.jsx (`.rc-pa-*`) | PredictionCard.jsx / .css | 16.4 s | 20.4 s |
| `standardizing-enterprise-v2` | `SE-Cut` | standardizingCut.mjs, StandardizingCut.jsx (`.rc-se-*`) | StandardizingCard.jsx | 57.6 s | 76.9 s |
| `powering-franchising-v2` | `PF-Cut` | franchisingCut.mjs, FranchisingCut.jsx (`.rc-pf-*`) | FranchisingMobile.jsx, CompactBoard | 43.6 s | 59.2 s |
| `innovating-consulting-v2` | `IC-Cut` | consultingCut.mjs, ConsultingCut.jsx (`.rc-ic-*`) | ConsultingMobile.jsx, CompactBoard, ReportingCard | 65.7 s | 84.3 s |
| `content-adaptation-v2` | `CA-Cut` | adaptationCut.mjs, AdaptationCut.jsx (`.rc-ca-*`) | AdaptationUnitsCard.jsx | 29.4 s | 35.4 s |

(Plans in lib/remotion/, components in components/remotion/. The story of each film, scene by scene, is the comment at the top of its plan; where every piece stands in the
vertical film is `MOB` and the comment over it in its component.)

**Risk & Liability** (one thread, Ben R; title "No Business Should Live In Fear / Of Risk And Legal Liability"; closing "Taskmaverick Automates Surveys / To Prevent Legal
Liability"): the Discrimination Survey posted to three people, a face at each card's right; Ben R's opened in his phone, his Yes raising the Discrimination Alert at the phone's
right, level with that Yes; the ticket opened INSIDE the same phone (the responder's face on the island), its Resolution Steps answered; his next survey, which starts with an
HR training paged in the phone (text, a swipe from the center, the quiz); the web report "HR Survey Records" edge to edge, Ben R opened, the names of his surveys, the Response
column of one survey's answers and the names of his trainings outlined as vertical blocks. Vertical: the three surveys one under the other, each person over its card; the
phone at the top with the ticket UNDER it and the arrow out of the answer (`AnswerArrow`'s way); the report as its card.

**Meal & Rest Breaks** (one break, Anna F's Lunch Break 30 min; title "Breaks Should Never Be Missed / To Avoid Costs & Liability"; closing "Taskmaverick Automates Breaks /
Ensuring Compliance, Reducing Liability / And Freeing Up Management"): the break area's photograph with the break board's tablet live on its wall (the one film of the seven
with a tablet: the story is about that display); the tablet comes off the wall, Anna F then Ben R claim a break and sit on it; their execution timers outlined; Anna F's break
alone, its timer run fast to 00:35:00 (the opt-in fast run), the Break Exceeded ticket at its right, the written notice and the corrective training under it (one tree); the
tablet later in the day: Open, Claimed, then her break closed, each column outlined; the web Team Board (Front Desk opened, the Claimed column whole) and the Break Compliance
report (Anna F opened, Closed % whole). Vertical: the picture and the tablet as wide as the stage, the avatars coming down from over it; the break's card on top and what it
raises under it with a line down; the Team Board as the approved card (CompactBoard), the report as its own.

**Prediction & AI** (the section is ONE sentence; title "Risk Exposure Should Be / Predicted By AI Models"; closing "Taskmaverick Collects The Data / AI Needs To Predict Risk
Exposure"): the Risk Data report edge to edge, West Location down to Operations, Emily Carter and her missions, the levels outlined one under the other; the cursor opens
Safety Audit, its five answers unfold; the two answers that raised a Safety Alert outlined as rows. The page is never scrolled (the section's own video scrolls it). Vertical:
the page on a monitor for 0.8 s, then one card as big as the stage, the answers unfolding in it.

**Standardizing Enterprise** (one mission once picked, Opening Checklist; title "An Organization’s Knowledge Should Be / Preserved And Transferred To Everyone"): the Operations
Manual and the five missions it becomes, one of each type; the phone with the same five on its board, each type opened in turn (task, checklist, survey, audit, then a swipe
and the Media mission's page of lessons), what makes it that type outlined; Missions › In Library edge to edge, the five rows then the Type column; the side panel's Assigned
tab, then Anna F's and the Kitchen Team's phones ON TOP of the page, the mission posted on each; the builder, the title retyped ("Store Opening Checklist"), the tree of the
library's mission and its two copies taking the new title; a schedule under each copy. Vertical: the manual on top, one arrow down, the five missions two a row; the phone by
itself as tall as the stage; the library and the builder as cards (`mobileBoard: false` in the plan: this film's library is not the Overview board).

**Powering Franchising** (Riverside Bakery, the mission Pastry Display Setup, three franchisees; title "A Franchise Should Be Simple / To Operate And Appealing To Own"):
Missions › In Marketplace, the franchisor's filter and its three catalogs; Import pressed on two catalogs, then the marketplace's card and its copy at each franchisee; the
builder, "Fall " typed in front of the title, every copy taking it; the Team Board with Main Street opened, its nine missions in steps of three; the auditor's phone, the three
brand audits posted, Main Street's opened, swiped from the center, its walkthrough video playing; the Usage Report's Gallery View. Vertical: the marketplace, the builder and
the report as cards (FranchisingMobile.jsx), the card with its copies under it, each franchisee over its copy in one line, the Team Board as the approved card.

**Innovating Consulting** (Summit Ops Consulting, the catalog Lean Kitchen, the mission Prep Station Setup; no phone, no tablet; title "Consulting Strategies Should Be /
Automated To Generate Recurring Revenue"): the consultant's marketplace; four standards exported into one catalog; outside the product, the catalog made public (a light, a
crowd), coins and the monthly revenue; the builder, "Lean " typed, the mission at three clients taking the new title; the client's Team Board, West Location opened, Open,
Claimed, Closed At as whole columns in steps, then who performed and the duration; the Data Board down to Emily Carter's missions; a BI report on a monitor, the value against
the cost. Vertical: every web page a card (ConsultingMobile.jsx; the Team Board the approved card; the Data Board Reporting & AI's), the standards two a row over the catalog.

**Content Adaptation** (one mission, Meal & Rest Breaks, in two states; title "Mission Content Should Automatically / Adapt To Local Jurisdictions"; closing "Taskmaverick
Adapts Content / To Laws, Rules & Regulations"): one tree: the library's card on top, a purple line down to California and Texas, the mission landing in each with its
schedule in that state's time zone; Texas's mission opened in a phone over Texas's column, its guide written rule by rule; California's the same, at its left: two phones side
by side, the same mission, two guides; the web Units page edge to edge, State, County, City outlined left to right as he names them (the film's page has them in that order:
the product's page has City, County, State). Vertical: the library's card on top and a state a row under it; a state's phone takes the stage by itself.

**The narrator's lines** are each plan's `NARRATION`: the title read as written, then each scene's own words in the website's narration (lib/sections/<id>.mjs) made a spoken
sentence with fillers only. Scenes played far from their own speed once the voices were made (`FIT`; nothing was changed for them, the Operations films have scenes at 2.5):
Risk & Liability's `training` 1.91 (the lesson, its swipe, two ticks and Submit under one line), Meal & Rest Breaks's `claim` 1.87 (two people claim under one line) and
`display` 0.16 (an outline only: slowed to the line), Powering Franchising's `audits` 1.91. To slow one: a longer narrator's line (the script box on All videos, or `NARRATION`),
then its voice.

**Registered:** `CUTS` (lib/remotion/cuts.mjs, each with the narrator's layout), `CUT_COMPONENTS`, `VOICED_BOARDS`, the looks `remotion`, `remotion-narrator` and
`remotion-mobile` (lib/storyboardVariations.mjs), `ROWS` of scripts/capture-cuts.mjs (`rk-v2`, `bk-v2`, `pa-v2`, `se-v2`, `pf-v2`, `ic-v2`, `ca-v2`), the films' stylesheets in
components/Storyboard.jsx, and the videos project: `src/<xx>cut/`, three compositions each (`<XX>-Cut`, `<XX>-Cut-Narrator`, `<XX>-Cut-Narrator-Mobile` at 1080 x 1920) and the
scripts `render:<xx>-cut`, `render:<xx>-cut-narrator`, `render:<xx>-cut-narrator-mobile` (the last with `--concurrency=1`); the pictures these films load were copied into its
public/ (storyboard-art/break-room.jpg, land.jpg, crowd.webp, coin.webp, bi-monitor.webp, hr-training.jpg, operational-manual-plaques.webp, eight of industries/media/).
`/Images/Training.png` (components/MediaTraining.jsx, in the earlier films' imports too) is not in the videos project. They are NOT on the landing page (it shows the first five
of Training and of Operations).

**The stages got additive hooks only** (each still draws its section's slides as before without them): RiskStage (`RiskPanel`, `RISK_PARTS`, `bare`, `state.person`,
`state.answered`), BreaksStage (`BREAKS_ROSTER`, `bare`, `state.fold`), PredictionStage (`bare`, `state.open`, `PREDICTION_PARTS`), AdaptationStage (exports), FranchisingStage
(`bare`, `AuditMission`, `FRANCHISE`), ConsultingStage (`CONSULTING_PARTS`, `ValueReport`); StandardizingStage's pieces are used as they are.

**Not done.** Nobody has looked at or played any of these fourteen pictures (seven films, two shapes). Their rows on All storyboards are not made
(`npm run gen:storyboards -- --only rk-v2,bk-v2,pa-v2,se-v2,pf-v2,ic-v2,ca-v2`, the site running); nothing is rendered.

**Doubts to look at.** Prediction & AI is 16 s: the section is one sentence, and the film does not scroll the report as the section's video does. Innovating Consulting does not
show the Overview's History view nor the click on Reports (its columns say the same on the Team Board). Content Adaptation's Units page has its columns in the words' order, not
the product's. Risk & Liability's report opens Ben R's row (the section's slides open Anna F's). Meal & Rest Breaks is the one film here with a tablet. In the vertical films a
phone takes the stage by itself where the horizontal film has two things side by side (Content Adaptation's two phones are shown one at a time).

## The Missions page's tabs have the product's names (the user, 2026-11-25; files parse, NOT looked at or played)

The user, of Standardizing Enterprise's dashboard, with a picture of the product's own row: "call it main library not in library in dashboard", "change all these to picture".

The tabs of the web app's Missions page, as the section stages and the films draw them (`MISSION_TABS`, `WebChrome` in `components/sections/StandardizingStage.jsx`), are
now the picture's: **Main Library, Teams, Tickets, Processes, Courses, Marketplace**. They were In Library, In Teams, As Tickets, Within Processes, Within Courses,
In Marketplace.

- The row is one piece shared by Standardizing Enterprise, Powering Franchising and Innovating Consulting (their library, marketplace and mission builder pages), so all
  three have the new names; a page says which tab is on by its name (`tab="Main Library"`, `tab="Marketplace"`).
- Where a film or a slide WRITES a tab's name on the picture it follows: "Missions › Main Library" over the source mission (Standardizing Enterprise's tree, Content
  Adaptation's), "Missions · Main Library" and "Missions · Marketplace" on the mobile films' cards.
- The row's LOOK was not changed: measured on the picture, it is already ours (inactive #6a6a6a, the blue line under the tab that is on, the #d3d3d3 line under the row).
- Not changed: the simulator's web app on `/running` and the AI demo call (`components/web/WebMissions.jsx`, its own list: there the names are also what its commands
  use), and the slide boards' captured pictures (`public/storyboard/<board>.json`), which keep the old names until those boards are captured again; the films draw the
  page live, so they have the new names at once.

## Website videos, and its first film, Micro-Training (the user, 2026-11-25; voices made, files parse, the plan builds, NOT run in a browser, looked at, played or rendered)

"create for me a new video page in http://localhost:3000/storyboard with new videos for the website, the first video's script is this: [nine lines] ... I want you to make it
using remotion and same style as videos in http://localhost:3000/storyboard?video=all-videos wiht everything same".

**The page.** `/storyboard?video=website-videos`, in the board menu between All videos and All storyboards (`ONLY_BOARDS`, lib/storyboardAllStoryboards.mjs). It IS the All
videos page (components/StoryboardAllVideos.jsx) given another list: the component takes `page` = {id, name, groups} (default: All videos' own, `ALL_PAGE`); Website videos'
is `WEBSITE_PAGE` in lib/storyboardWebsiteVideos.mjs (one group, "Website", one video so far). Everything of All videos is there: the canvas, a video's purple title, the
narrator's script box (and the blue label's box) over it, the bar, fullscreen, the comments and their pins, the inspector's Comments / Variations / Titles, the Comment tool,
references dropped on the canvas (kept under the page's own id: content/storyboard/website-videos.json), Export. The view and the video selected are kept per page.

**Its videos are films only.** An entry says `film: true`: there are no slides (no public/storyboard/<board>.json is fetched; `FILM_VIDEO` stands for it), its Variation 1 has
nothing to play ("Pick one of its Remotion variations"), and its right-click menu has no "Open its board". What is kept of the board (variations, comments, retyped words, the
narrator's lines) is content/storyboard/<board>.json like any board's; scripts/storyboard.mjs takes these boards (`FILM_BOARDS`: `loadBoard` gives them no frames), so
`variation-add`, `cut-text` and the rest work on them.

**Micro-Training** (`website-micro-training`, cut id `MT-Cut`): lib/remotion/microTrainingCut.mjs (the plan; its header says the scenes) + components/remotion/MicroTrainingCut.jsx
(+ `.css`, prefix `.rc-wm-*`).
- **The script is the user's, word for word** (`NARRATION`): line 1 is the title ("Constant Training Is Essential / To Business Success", there from the first frame, its yellow
  line travelling under it with the voice); lines 2 to 9 a scene each; the a / b / c under lines 4 and 6 are said in their sentence ("... as text, audio, or video", "... on a
  daily, weekly, or monthly basis"). The labels and the short sentences the film shows WITHOUT the narrator (`SAYS`) are mine, in the films' hand.
- **The scenes**, one thread (Anna F's Stock Shelving): her phone big at the left, the words at its right: the long course ("≈ 2 hours") under which her work is posted, its date
  moved on a week twice (timer orange), then ignored (timer red, grayed, a red line through it); it folds away and the micro-lesson is posted ("≈ 1 min"), outlined; opened, its
  three lessons outlined, Claim, then a text, an audio, a video, a screen each (swipes from the center); the video's play pressed, its bar outlined; Back, her work outlined.
  Then the web Timeline edge to edge: the period buttons, then a day, a week, a month of hers outlined (one outline growing, `PICKS`); Automated Coaching's "adds up"; the
  user's Repeat Training rows with the week going round twice; her phone again with an audit in it, the cursor presses Fail on the door hinges and a lesson pops at its right,
  level with it, the purple arrow out of the answer, the words down right of the phone. The film ends there: the script has no closing title (one can be added in the Titles tab).
- **Every beat is placed at the word it is about** (`saidAt`: "postponed", "ignored", "effective", "text", "audio", "video", "minimize", "daily", "weekly", "monthly",
  "reaction"), so retyping a line moves them. With the voices made, each scene's action plays at 1.0 to 1.5 times its own speed (`fitOf`): none outlasts its line.
- **Shared pieces it uses, all additive changes:** a 'text' kind of lesson in `LessonMission` (its words, no play bar; a text icon on its row: SectionParts.jsx / .css);
  `picks` on CoachingStage's Timeline (a film's own stretches of days to outline); `Tags` and `MicroRows` exported from CoachingCut.jsx; Coaching's `BIG`, `WORDS_AT`,
  `ADD_DAYS`, `ROWS` and Reactive's `AuditPanel`, as they are.
- **The mobile film** is laid out in the mobile stage (`MobileBox`): her phone as tall as the stage; the Timeline as Coaching's smaller card (its day / week / month outlines are
  not on the card: they are skipped there); the rows as they are; the audit's phone at the top and the lesson under it, the arrow out of the answer and down (`PHONE_STACK`).
- **Registered** as every film: lib/remotion/cuts.mjs, components/remotion/index.js, `VOICED_BOARDS` (lib/remotion/cutTitles.mjs), the looks `remotion`, `remotion-narrator`,
  `remotion-mobile` (lib/storyboardVariations.mjs), its stylesheet in Storyboard.jsx, the videos project (src/mtcut/, three Compositions in Root.tsx, `render:mt-cut-narrator`,
  `render:mt-cut`, `render:mt-cut-narrator-mobile` with `--concurrency=1`). Variations: v2 "Variation 2 · Remotion cut" (kept), v3 "Variation 3 · Narrator" (plays), v4 "Mobile
  (vertical)" (kept). Voices: `npm run gen:voice -- --video website-micro-training --layout narrator` (and `--layout plain`), made: 49.3 s with the narrator, 59.0 s without.
- **Not done:** no row on All storyboards (`ROWS` of scripts/capture-cuts.mjs, a capture with the site running), not on the landing page, nothing rendered.
- **The next video of this page:** its plan and component, registered as above, an entry in lib/storyboardWebsiteVideos.mjs `GROUPS`, `variation-add` three times
  (`--video <board>`), `npm run gen:voice`.

### Micro-Training, the second round (the user, 2026-11-25; written, the plan builds in its three tellings, NOT played or looked at)

A picture of Automated Coaching's two missions side by side, with "Repetition can be essential to learning concepts, and to retaining information": "use this image"; then of
"But due to time constraints ..." and "Taskmaverick innovation allows for brief and effective training": "show an art that goes with it, not a UI element yet, maybe use gpt in my
chrome, but make sure it's good art, also add a sfx variation and grab sound effects from something like openverse not made by code".

- **Repetition is the two missions side by side** (`SIDE` in lib/remotion/microTrainingCut.mjs): Stock Shelving (its video plays) and Fire Safety (its picture), each with its card,
  its lesson, its schedule ("Every 2 Weeks", "Twice A Week") and a month whose days light up as it goes by, the schedule counting them. "Repetition": the cards and lessons;
  "learning concepts": the schedules; "retaining information": the months. Automated Coaching's own pieces (`Micro`, `mobileTiles`, exported from CoachingCut.jsx; `MICRO`).
- **The pictures of "postponed" and "brief"** (`ART`): two photographs of BEN R (his avatar, public/avatars/03.png, as the face's reference; a first one with Anna F was
  dropped when the user said "do not use female images I prefer male"): a hurried stockroom with his training binder forgotten under dust, then the same man calm at tidy
  shelves taking a lesson on his phone for a few seconds. **Made with ChatGPT in the user's Chrome** (chat "Generate Restaurant Stockroom Image"; the prompts are the jobs
  `micro-postponed` / `micro-brief` of scripts/generate-images.mjs), each 1672 x 940, taken out of the page at its own size (a full-size overlay, four overlapping zooms,
  stitched with PIL). Ben R is the film's person since: his face on the phone, his row on the dashboard (`BEN_LESSONS`: four lessons, 20 in the month, the same "adds up"
  numbers; `TIMELINE`, `PICKS` one row lower), him as the audit's performer (`who`, additive, components/sections/ReactiveStage.jsx). Edge to edge over the band, the words in the band, a
  slow push-in (`ART.push`), the second over the first; his phone comes in at "divided" with his work and the micro-lesson already on his board.
  `ART.ready` is true: 49.6 s with the narrator, no scene faster than 1.54 times its own speed (checked as data in node).
- **Variation 5 · Narrator + sound effects** (look `remotion-narrator-sfx`, layout 'narrator-sfx', it plays; the narrator's film itself: the same words, voice and seconds).
  Seven real recordings found through Openverse's audio search (api.openverse.org), all **CC0 1.0**, all from Freesound, downloaded as they are, nothing made or trimmed by code:

  | file (public/sfx/) | what it plays on | Freesound | by |
  | --- | --- | --- | --- |
  | click.mp3 | every press of the cursor | Soft UI Button Click (528561) | Jummit |
  | pop.mp3 | a card, a lesson, a schedule or a tag posted | Pop 2 (244654) | greenvwbeetle |
  | whoosh.mp3 | every change of scene | Whoosh #1 (427823) | Kinoton |
  | swipe.mp3 | every swipe on the phone | Swipe Whoosh (60007) | qubodup |
  | chime.mp3 | a lesson posted to someone (the micro-lesson; the audit's lesson) | Chime Notification (380482) | Jofae |
  | tick.mp3 | a date moved, the dashboard's outline growing, a day underlined or lit | 1 Tick soft (643962) | Duisterwho |
  | error.mp3 | a training ignored, the audit's Fail | SeriousError01c.aif (145284) | Kuru23 |

  Their volumes under the narrator and their credits are lib/remotion/sfx.mjs (`SFX`); `sfxCues` turns a plan's cues into real seconds and merges two of the same sound closer
  than 0.07 s; components/remotion/CutSfx.jsx plays them (Sequence + Audio). 47 cues in the film as it is (40 with the pictures). The videos project has the sounds in its
  public/sfx/ and the composition MT-Cut-Narrator-Sfx (`npm run render:mt-cut-narrator-sfx`). A sound that does not suit is changed in `SFX` (another Openverse result), its
  level by its `volume`. Not listened to by me.

### Training Innovation: the rest of the section (the user, 2026-11-26; voices made, the plan builds in node, NOT run in a browser, looked at, played or rendered)

"continue Training Innovation video in website videos in storyboard", with the narration of November 25 (`Website Narration (November 25, 2026).docx`). Micro-Training's script
was the first nine lines of its section, "Training Innovation"; the film now says all twenty, and the page calls it **Training Innovation** (lib/storyboardWebsiteVideos.mjs; the
board is still `website-micro-training`, the cut `MT-Cut`). `NARRATION` has the eleven new lines word for word, the last one a closing title of three lines (`CLOSING_WORDS`);
`SAYS` has their screen words for the film told without the narrator. 113.1 s with the narrator, 129.6 s without; both voices made (the sound-effects variation uses the
narrator's).

The audit, which was the film's last scene at "reaction to events", is now at its own line ("when Audits uncover failures"), after the test. The scenes 8 to 19 (the plan's
header lists them): a test opened in Ben R's phone at the left (Dynamic Testing's place, `testingCut` `TREE`, `placesOf`, the words DOWN RIGHT of the phone), its two wrong answers
raising a lesson each, level with the answer, a straight arrow; the same phone with Reactive Training's audit, swiped up to the door hinges, its Fail raising two lessons, one
to Carla M and one to Leo T (a face at the right of each card), outlined as one; his phone big again with the words at its right: Learning Efficiency's Closing Checklist swiped
up to step 4, its training outlined then pressed, the lesson opening inside the same phone on its text; the language button: the text in Spanish, outlined; a swipe to the quiz,
in English, Submit & Close outlined; two ticks (one wrong), the failed quiz's note outlined, back to the text; Learning Efficiency's History edge to edge: its date range, then
its Closed At and Duration columns whole, then a row's side window and its responses, then Export; the team's tablet: Menu, Knowledge Base; the closing title.

Shared pieces, all additive: three outline targets on the History page (components/sections/LearningStage.jsx: `range`, `tool-export`, `col-closed`). Everything else is used
as it is (trainingParts `Panel`, `Question`; ReactiveStage `AuditPanel`; LearningStage `Work`; `LearningBoard`; `MotionTablet`; `KnowledgeBase`; `PanelScroll`;
phoneStackMobile `testingMobile`, `reactiveMobile`). The mobile film: the test's and the audit's phone at the top of the stage and what they raise under it (the arrows out of
the answers), the checklist's phone as tall as the stage, History as its smaller card, the tablet as wide as the stage. Not done: no row on All storyboards, nothing rendered.

### The Player's audio tags for a film with sound effects (the user's error, 2026-11-26; written, the numbers checked as data in node, NOT run in a browser)

"Tried to simultaneously mount 6 <Html5Audio /> tags at the same time ... limited to 5": Remotion's Player has 5 shared audio tags by default; every `<Audio>` on at one time
takes one, and one more is taken on the frame a sound starts as another ends (the new one is registered before the old one is let go). The sound-effects variation's repetition
scene has four ticks at once under the narrator: 5, and 6 at a swap. Two things:
- **The Player is given more tags, by board** (`numberOfSharedAudioTags={cutAudioTagsOf(board)}`, components/StoryboardRemotionCut.jsx; lib/remotion/cuts.mjs): 12
  (`SFX_AUDIO_TAGS`, lib/remotion/sfx.mjs) for a board with a layout named '...sfx', Remotion's own 5 for the others. By BOARD and not by the variation that plays: the number
  cannot change while a Player is mounted (Remotion throws "The number of shared audio tags has changed dynamically"); a page open while this changed must be reloaded.
- **Never more than `SFX_AT_ONCE` (6) effects at once** (`sfxCues`): a cue that would be the seventh is left out. None is with the film as it is (69 cues, four at once at most),
  but a retyped script moves the cues, and the Player's tags must be enough whatever it does.
A render has no such limit. A new film with sound effects: name its layout '...sfx' and it gets the tags.

### Training Innovation: the user's first look (2026-11-26, a picture of the film at 0:22; the plan walked as data in node, files parse, NOT run in a browser, looked at or played)

A picture of the phone on its video's screen with the photograph of "brief" still behind it: "the video is wrong, first of all training is the personal board here not courses,
please also refer to the other videos too. also make sure to remove the image behind UI. also the images looks really bad, make some sort of art instead of images".

- **The picture behind the phone was my bug.** The pictures went at `B.artOut`; the closing title I had added took the same name for ITS beat, so they stayed to the film's end.
  Two more of the same kind were found by listing every beat assigned twice: the checklist's scene had taken `B.work` (the times of his work's cards: they were never drawn) and
  the quiz's way back `B.back` (the press on Back in the first mission: it never closed). The new beats are `B.weekOut`, `B.check`, `B.again`. **A beat's name is unique in a
  plan: before adding one, grep `B.<name> =`.**
- **The art is DRAWN (`ART`, `WEEK`; `WeekArt` in components/remotion/MicroTrainingCut.jsx, `.rc-wm-week` ...): a busy week**, not photographs and not the product's UI. Five
  days, a column each with four places. "time constraints": the week fills with slate blocks of work; the one yellow block, Training, is on Monday's last place. "postponed":
  work drops into its place and it hops to Wednesday, then to Friday. "ignored": it falls out under the week, gray, a red line through it. "brief": it is yellow again and
  breaks into five small lessons, each sliding into the little room one task a day gives up. "effective": a check pops on each. It goes as his phone comes. The mobile film has
  the same week with narrower days and taller places (`WEEK_GEO.mobile`). The two photographs (public/storyboard-art/micro-postponed.jpg, micro-brief.jpg) are no longer used;
  the files are still there.
- **The records are on the PERSONAL BOARD** (scenes 15 to 17): Overview › Personal Board › History, the Overview's own board (`OverviewBoard`, components/sections/MonitoringStage.jsx)
  with the film's rows (`historyRows`), told every dashboard's way (lib/remotion/boardCore.mjs, components/remotion/BoardParts.jsx): six people collapsed, the cursor opens Ben
  Rivera, his seven closed lessons unfold under "Organization Missions"; the dates at the toolbar's right outlined ("over any time period"); his Closed At column, then his
  Duration column, each whole from its title to his last lesson ("when", "the duration": Live Monitoring's film outlines the same two in this order); the one lesson that took
  far too long (its Claimed timer red) outlined ("improve curriculums"), then Export ("regulatory audits"). It was Learning Efficiency's Course board's History with a side
  window. `OverviewBoard` names its Export tool and its dates now (`tool-export`, `range`: additive); the three names added to LearningStage.jsx for the first version are out.
  The mobile film gets the board's smaller card by itself (the cut says `boardMarksAt`).
- **Not changed, the same Course board:** Learning Efficiency's own film and Data & AI's still show History on the Course board.

### Training Innovation: no sound effects (the user, 2026-11-27: "good but remove all sfx"; the plan builds, files parse, NOT played)

The film has no sound but its voice. Variation 5 (Narrator + sound effects) is deleted from the board and Variation 3 (Narrator) plays; the look `remotion-narrator-sfx`, the
layout 'narrator-sfx' (lib/remotion/cuts.mjs, `VOICED_BOARDS`), the plan's cues (`sfx`) and `<CutSfx>` in the film are out, and so are the render project's composition
MT-Cut-Narrator-Sfx and its script. KEPT, UNUSED: the seven recordings (public/sfx/, in both projects), lib/remotion/sfx.mjs, components/remotion/CutSfx.jsx, and the Player's
tags by board (`cutAudioTagsOf`: 5 for every board again). The Player of this board had 12 tags: a page that was open when this changed must be reloaded once (Remotion throws
when the number changes on a mounted Player). **Do not add sound effects to a film unless the user asks for them again.**

### Training Innovation's Variation 5: key words and captions (the user, 2026-11-27; the plan builds, files parse, NOT run in a browser, looked at or played)

"make me a variation where we don't have the title in blue with title in white, just a caption control, with some words on the screen like how videos of real softwares do
it" (with the narration of November 25 again: its Training Innovation section is the same, word for word).

The look `remotion-narrator-words`, the layout 'narrator-words' (`WORDS_LAYOUT`, lib/remotion/microTrainingCut.mjs): the narrator's film itself (a layout named
'narrator-...': the same voice, the same 113.5 s), it plays; Variation 3 is untouched.
- **No band.** A cut that says `look.keywords` has neither the blue label nor the white sentence: each scene shows only its KEY WORDS (`KeyWords`, components/remotion/CutParts.jsx,
  `.rc-key`): one or two short lines, Montserrat bold, white, nothing round them, where the sentence's words stood (beside a phone: 62 px, left-aligned, in the middle of the
  picture's height or down right of the phone; under an edge-to-edge page or the drawn week: one centered line of 46 px in the band's room). They come in word by word, rising
  a little, and go with their sentence. The opening and closing titles are as in every telling.
- **The key words are mine**, out of the script's own words (`KEY_WORDS`): Postponed, Or Ignored · Brief And Effective · Text, Audio / Or Video · A Few / Seconds · Daily, Weekly
  Or Monthly · It Adds Up Over Time · Repeat To Retain · Triggered / By Events · Wrong Answers / Assign Lessons · Failed Audits / Assign Lessons · A Refresher / Before Critical
  Work · Translated / Instantly · Pass A Quiz / To Complete · Open Until / It Is Right · Any Time Period · When, And For How Long · Better Curriculums, Audit Ready · Knowledge
  While Working. Retyped by a double-click on them in the picture, or in the small box over the script (which has the key words in this telling): the key '<id>:key' of the
  cut's words (lib/remotion/cutCore.mjs `say`, `textOf`); a line too long for its place is cut in two.
- **The captions** (lib/remotion/cutCaptions.mjs `captionCuesOf`): what the voice says, a line of at most 58 letters at a time (cut at a comma where one is near), white on a
  dark plate at the bottom of the picture, each on for its share of its line's seconds. The film draws them when asked (`captions`, a prop: `CutCaptions`); with them on, the
  key words stand a little higher. **The CC button** is on the video's bar, between the clock and Fullscreen, for a film whose telling says `look.captions`
  (components/StoryboardRemotionCut.jsx; `.sb-pl-cc`): on by default, remembered by board (`storyboard:cc:<board>`). `captionsVtt(cut)` gives the same as a WebVTT text.
- **Renders** (D:\Documents\Saas\videos): `npm run render:mt-cut-words` (MT-Cut-Words: no captions in the picture) and `npm run render:mt-cut-words-captions`
  (MT-Cut-Words-Captions: with them). The page's Export button renders the first.
- **Another film gets it** by: a `KEY_WORDS` map and the loop that gives each sentence its `key` in its plan, `look: {keywords: true, captions: true}` for its layout
  'narrator-words', `captions` passed from its component's props to `<CutFrame>`, the layout in lib/remotion/cuts.mjs and `VOICED_BOARDS`, its board in the look's `boards`.

### The landing page of 2026-11-27: industries at home, the eight sections, play buttons, "Up next" (files parse, the films are read as data, NOT run in a browser, built or looked at)

"in main website please put in home industries instead of the introduction video, and on the right put the sections I sent in the world document (for now just shuffle the
videos we have to what closely match, obviously training inovation is the only one that matches the title/script), also make sure to put just the first word like training
instead of training inovation, and give me two other variation where if I press F2 it shows first word bold title as we have it now, but second word regular. and F3 to show me
both words as a normal title. also place a blue circle play button in the begining of each subsection and turns red pause button on click and plays video automatically. also
when video ends scroll to next automatically, maybe a small 1 second countdown to play next or user clicks on it".

- **The sections** are the eight of the narration's "Landing Summary" (lib/chapters.js `GROUPS`: `name` the first word, `rest` the second): Training (Innovation),
  Certification (Tracking), Workflow (Automation), Auditing (Effectively), Risk (Prevention), Break (Automation), Monitoring (Live), Knowledge (Continuity).
- **The videos** are all 27 films we have, shuffled into the section each matches most closely (`CHAPTERS`, written by reading each film's own title): Training: Training
  Innovation, Automated Coaching, Reactive Training, Dynamic Testing, Learning Efficiency, Mass Broadcasting · Certification: Automated Certification · Workflow: Increased
  Efficiency, Improved Quality, Precision Planning, Requesting Maintenance, Requesting Support, Tracking Expirations, Replenishing Inventory, Exception Management · Auditing:
  Dynamic Auditing · Risk: Risk & Liability, Prediction & AI · Break: Meal & Rest Breaks · Monitoring: Live Oversight, Live Monitoring, Reporting & AI, Training Data & AI ·
  Knowledge: Standardizing Enterprise, Powering Franchising, Innovating Consulting, Content Adaptation. Only Training Innovation was made for its section. Every film has its
  loader (components/landingFilmLoaders.js). The saved landing content's version is 3 (`LANDING_VERSION`: an older content/landing.local.json is ignored).
- **The home page** of the reel is the industries (`HomeIndustries` in components/ReelMedia.jsx round `IndustryGrid`; `.home-ind`): the Use Cases heading over the nine
  industries, three across, in the page's height. The introduction film is on no page (its code and its loader are kept). The Use Cases section under the reel is unchanged.
- **The titles' three ways** (`useTitleModes`, components/LandingToc.jsx; `.lp-sec-rest`): the first word alone; **F2**: the first word bold, the second regular; **F3**: both
  as the title. The key again goes back; remembered (`tm:lp-title`). The outline, the mobile selector and menu, and the blue label over each video change together.
  **The mobile reel's full-video view moved from F2 to F4.**
- **The play buttons** (`ItemPlay`): a blue circle with a triangle at the beginning of each subsection, in the outline and the mobile menu; a press goes to that video and
  plays it; it is a red circle with the pause bars while that video plays, and a press holds it. lib/landingPlayback.js is what ties the outline to the films: a film
  registers itself (`register`: play, pause, shown: the desktop and the mobile reel each have the chapter, the one displayed plays), says what it does (`setPlaying`), the
  page says how to go to a chapter (`setNavigator`, Landing's `goToChapter`), `requestPlay(id)` goes there then plays, `usePlayingId()` is the video that plays.
- **"Up next"** (components/LandingFilm.jsx; `.lf-next`): when a film ends a small card over its corner names the next video, its ring filling for 1 s (`NEXT_MS`), then the
  page goes there and plays it; a press on the card goes at once, its cross keeps the reader there. None after the last video.
- **Not done:** the Training Innovation film plays its key-words telling on the landing page with no captions (the landing's player has no CC button).

### The landing page: sections only, no subsections (the user, 2026-11-27, of the version above; files parse, the eight films are read as data, NOT run in a browser or looked at)

"not like this, right now since we don't have subsection, we have only sections like training Certification workflow etc.. there is no automated coaching nothing". I had listed
our 27 films under the eight sections as subsections. Now:
- **A section is ONE entry and ONE video**, and no other video's name is on the page. lib/chapters.js `CHAPTERS` has eight chapters, each its section's two words (`title` the
  first, `rest` the second) and the film that plays for it: Training → Training Innovation (its own film); Certification → Automated Certification; Workflow → Increased
  Efficiency; Auditing → Dynamic Auditing; Risk → Risk & Liability; Break → Meal & Rest Breaks; Monitoring → Live Oversight; Knowledge → Standardizing Enterprise (seven
  stand-ins: their own names are nowhere). `LANDING_VERSION` 4.
- **The outline is a flat list** (components/LandingToc.jsx `.lp-flat`: a section with one item): the round play button, then the section's name, bold; a press on the name
  goes to its video; the row of the video the page is on has the blue box. No chevron, nothing under a section. The mobile menu is the same list, and the mobile selector
  names the section alone. (A section with several items would be the tree again, by itself.)
- **The heading over a video** is the section's name alone, bold (`ReelHead`: no group label, no count); the poster's blue label is the section's name. F2 and F3 show the
  second word there too, as in the outline.
- What "The landing page of 2026-11-27" above says of 27 films and of subsections is superseded by this; the rest of it (industries at home, F2 / F3, F4 for the full-video
  reel, the play buttons, "Up next") stands.

### Captions on the landing page's Training video (the user, 2026-11-27: "add caption control to training in website"; files parse, NOT run in a browser or looked at)

components/LandingFilm.jsx: a film whose telling has captions (`plan.look.captions`: Training's key-words telling, lib/remotion/microTrainingCut.mjs `WORDS_LAYOUT`) has a "CC"
button over its picture's top right corner (`.lf-cc`): on by default, it passes `captions` to the film, which draws what the voice says at the bottom of the picture
(`CutCaptions`); remembered across reloads (`tm:captions`). The seven other videos have no captions (their films show their sentences on the screen): no button. Another film
gets the button by saying `look.captions` and passing `captions` from its props to `<CutFrame>`. Not in the player's own fullscreen (the button is beside Remotion's Player,
not in it): the captions stay as they were set.

### Training Innovation: the user's nine comments (2026-11-27: "read comments on training inovation and fix the video"; voices made, the plan walked as data in node, files parse, NOT run in a browser, looked at or played; the nine pins marked done)

The nine pins were on Variation 3 (Narrator), the one that plays (`node scripts/storyboard.mjs vcomments --video website-micro-training`). Each was placed on the film by its
second, then fixed in the plan (lib/remotion/microTrainingCut.mjs; its header says the same) and the component (components/remotion/MicroTrainingCut.jsx). The film is 130.1 s
with the narrator (it was 113 s), 161.0 s without. Variation 5 (key words + captions) and the mobile film are the same plan, so they changed with it.

| The comment (its second) | What the film does now |
| --- | --- |
| "small pauses between daily, weekly" (0:30) | The narrator's line has a `[pause]` after "daily," and after "weekly,": half a second of silence each (see "A pause in a narrator's line" below). The line is THE USER'S OWN, retyped on the page that day ("For any given time period, the workload can be distributed on a daily, weekly, and monthly basis"): the pauses were put in that line with `cut-text`, its words untouched. |
| "expand on each time period to show more details" (0:31) | As each period is outlined a tag over it says what it holds: "Monday, Sep 1: 2 lessons · under 2 min", "The first week: 5 lessons · under 5 min", "September: 24 lessons · under 24 min" (`PERIODS`, counted from `BEN_LESSONS`). |
| "add these statements: on this day only these two lessons are assigned / each one will take less than one minute / but over time this can add up to significant knowledge without ever distrupting the work" (0:30) | Three sentences of their own, on the same Timeline: `day` (the two lessons of the 1st underlined, the cursor on them), `minute` (a "< 1 min" tag over each), `overtime` (the month's row and his total, the tag that counts up to "24 lessons a month ≈ 4.0 hours a year"). THEY REPLACE the script's "A few micro-lessons per day can add up to significant knowledge over time" (`adds`), which said the same as the third: my reading, say so if both are wanted. |
| "no need for this art, show dashboard" (0:45) | The two missions side by side are gone. Repetition is on the Timeline: Stock Shelving's name underlined, then each day it comes back on (the 1st, 8th, 15th, 22nd, 29th), the cursor going along its row. |
| "add: critical lessons can be repeated more often to ensure learning and retention" (0:40) | A sentence of its own after repetition (`critical`): Allergen Awareness comes back twice a week (nine days of the month: `CRITICAL`), a "Critical" tag over its name, its days underlined one after the other. |
| "show the mission and highlight it's type before going inside it, always in all videos we have to be clear ... we show the mission highlight what matters then get inside" (0:51) | Every mission of the film is first ITS CARD on his board with ITS TYPE outlined (Media, Test, Audit, Checklist: `P.kindOf`, held `SEEN` 0.8 s), then the cursor presses the card and the mission comes in over the board (`BoardCard`, `BOARD_TABS`, `open`). **A rule for every film from now on.** |
| "quiz before training, makes it more clear" (1:04) and "video here more sense that it's a lesson" (1:22) | Read together: the checklist's lesson is a QUIZ first, then its training, a VIDEO. It opens on its page of lessons ("1. Quiz", "2. Shelving Standards"), which is what is translated; Claim, the quiz in English; failed, the screen slides on to the video, which plays (`shelfAt`: pages 0, 1, 2). |
| "show reports not this. also show the video in details from other videos" (1:37) | Where a slow lesson and Export were outlined on History, the film goes to the REPORTS as Data & AI's film shows them (components/sections/TrainingDataStage.jsx): the Reports page, Training Summary picked (its side panel), opened, its people outlined, the first one opened to her trainings, outlined (`B.reports`, `B.pick`, `B.openReport`, `B.people`, `B.person`, `B.trainings`; layers `rlist`, `report`). My reading of "in details from other videos". |

**A pause in a narrator's line (new, every film).** `[pause]` in what the narrator says is half a second of silence, `[pause 0.8]` that many seconds
(lib/remotion/efficiencyVoice.mjs `VOICE_PAUSE`, `PAUSE_S`): the voice is sent an ElevenLabs break (`spokenOf`), the words on the screen and the captions never show it
(`shownVoice`, `saidOf`, `captionCuesOf`), and the words that turn white and every beat placed at a word (`saidAt`) wait for it (`SAID.rest`). It is typed like any other word
in the script box over the video, in the Titles tab or in a plan's `NARRATION`; the line's voice has to be made again (Ctrl+Enter there, or `npm run gen:voice`).

**Before changing a narrator's line, read what is saved.** `node scripts/storyboard.mjs cut-texts --video <board>` (or the board's file, `cuts[<id>].words`): a line the user
retyped on the page wins over the plan's, and the dry run of `generate-voice.mjs` shows the line that is really said. Here the plan's own line was about to get the pauses
while the film said the user's.

**The mobile film.** Its Timeline card takes the film's own boxes of days (`picks` of `CoachingTimeCard`, additive: a day, the first week, the days shown for the month) and,
from the repetition on, shows the nine days the critical lesson comes back on in place of the first eight (`MOB.repeat`, the days fading out and in), so both lessons' days
are all there. The Reports page and the Training Summary are Data & AI's smaller cards (`ReportsCard`, `SummaryCard`, the desktop first; the card of the report comes once its
people's outline has gone: `deskHold`). The cards in the phones are the same pieces as the horizontal film's.

**Voices.** Made that day: the narrator's `dashboards` (with its pauses, 7.3 s), `day`, `minute`, `overtime`, `critical`; the film without the narrator: `day`, `minute`,
`overtime`, `critical`. Both copies (the site's public/tts/cuts/ and the videos project's).

**The comments are marked done, and always are from now on (the user, the same day: "mark comments done as done", "and always do it").** Once a video's comments are fixed, each one
fixed is marked done in the same turn, without being asked: `node scripts/storyboard.mjs vcomment-set <board> "<video>" <n|id> done=true` (one that could not be fixed stays open and
is named). A Remotion cut's video is "<name> · Remotion cut" (here "Micro-Training · Remotion cut"); the comment commands find it by the comments it holds (`videoTitleOf`,
scripts/storyboard.mjs: before that day they knew only the runs, the cells and the layered videos, so a film's comments could be listed but not changed). A done comment has no
pin on the video; the list of the selected video keeps it. Nothing was played. An open page has to be reloaded. The renders (D:\Documents\Saas\videos:
`npm run render:mt-cut-narrator`, `render:mt-cut-words`, `render:mt-cut-narrator-mobile`) read the new plan by themselves.

### Training Innovation: the micro-lesson opens on its lessons, and its audio is heard (a tenth comment, 2026-11-27: "fix the comment, in training innovation"; the clip made, the plan walked as data in node, files parse, NOT run in a browser, looked at, played or listened to; the pin marked done)

The comment, at 0:17, where the mission's page of lessons with Claim was, its rows being outlined one after the other: "here no need for this, show text, audio and video in same
phone after clicking on mission, and play audio and play video".

- **No page of lessons, no Claim.** The card's type is outlined, the cursor presses the card and the mission comes in STRAIGHT ON ITS TEXT, "1/3", claimed as it opens (`B.claim` =
  `B.open` + 0.08; the mission's `page` starts at 1: lib/remotion/microTrainingCut.mjs). The text is outlined until the screen slides on.
- **The audio is played and HEARD.** At "audio" the cursor swipes up from the screen's center to "2/3"; on the narrator's last word it presses the lesson's play, and the lesson is
  heard: its first sentence, to its full stop ("Stack items no higher than the shelf edge.", 2.4 s), in the woman's voice Automated Coaching's lesson is read in, its bar running
  and outlined, the cursor gone, NOTHING SAID OVER IT: the narrator's next line waits for it (`AUDIO_LESSON`, `HEAR`, `B.hear`, `B.hearFrom`, `B.hearEnd`; the plan's
  `lessonAudio`, played by `LessonAudio` of components/remotion/SectionParts.jsx, put in components/remotion/MicroTrainingCut.jsx). The clip is
  `public/tts/lessons/shelving-standards-en-1.mp3`, made by `node scripts/generate-lesson-audio.mjs` (its `CLIPS` take it from the plan; the copy for the renders is made too).
- **Then the video.** Heard, the cursor swipes up to "3/3" and the next words come ("Each lesson takes only a few seconds ..."): it presses the video's play, the video plays, then
  Back, as before.

The film is 132.6 s with the narrator (it was 130.1 s), 161.6 s without; no narrator's line changed (no voice to make). The mobile film and the key-words telling are the same
plan. My reading of "in same phone": the three lessons one after the other in his phone, as the product pages them, not the three on one screen.

### Training Innovation: the three lessons on one page, each at its word (the user's answer to the version above, 2026-11-27; the voice made and measured, the plan walked as data in node, files parse, NOT run in a browser, looked at, played or listened to)

Of the version above (a lesson a screen, swiped, the audio heard after the narrator's line): "no text highlight text, audio then play audio, or video then play video, and all
three all in one page", then "no need to swipe up". It REPLACES that version's paging and its timing:

- **ONE PAGE.** The click on the card opens the mission with its three lessons one under the other on the same screen: a short summary (Media, its timers, its name, its one
  line), then a tile a lesson: "1/3 Storage Rules" its words, "2/3 Shelving Standards" its play bar, "3/3 Stock Rotation" its picture and its play bar. Nothing is paged, nothing
  is swiped. `LessonMission`'s `onePage` (components/remotion/SectionParts.jsx: `OnePage`, `LessonTile`; `.rc-lsn-one`, `.rc-lsn-tile`, `.rc-lsn-thead`, `.rc-lsn-tclip` in
  SectionParts.css; 463 of the screen's 507 px). Opt-in: every other film still pages a lesson a screen, as the real software does.
- **EACH THING AT ITS WORD** (the narrator's line, lib/remotion/microTrainingCut.mjs): "text" the text tile is outlined; "audio" the cursor presses the audio's play and the
  lesson is HEARD (one sentence, 2.4 s, the woman's voice), its tile outlined, the cursor gone; "or video" the cursor presses the video's play, the video plays on, outlined,
  under the next line, until Back at "minimize".
- **A PAUSE IN HIS LINE FOR THE LESSON.** For it to be heard with nothing said over it, the line is "... and assigned as text, audio, [pause 3] or video" (the words are the
  script's, untouched; the user sees the "[pause 3]" in the script box). The lesson starts where that silence REALLY starts in his audio (4.77 s in, 3.2 s long: it ends 0.6 s
  before "or video").

**Pauses measured in the audio (new, every film).** ElevenLabs' breaks are not exactly the seconds asked for, and where one falls cannot be told from the letters closely enough
to put a sound in it. When a line with "[pause]"s is made, lib/remotion/cutVoiceMake.mjs `measurePauses` lists the file's silences with ffmpeg (silencedetect; FFMPEG_PATH, the
PATH, Remotion's own ffmpeg in the site's or the render project's node_modules, Shotcut) and keeps the ones that are the breaks (nearest where each is expected by the letters,
then nearest the length asked) in the manifest: `pauses: [[at, seconds], ...]` (lib/remotion/cutVoiceAudio.mjs; read by lib/remotion/cutVoice.mjs `cutVoicePauses`). No ffmpeg:
nothing is kept and the films place them by the letters. `voiceClock(text, seconds, {measured})` (lib/remotion/efficiencyVoice.mjs) is the ONE place that says where each word
and each pause of a line falls: a pause takes its own seconds (it was 8 letters whatever its length); the words that turn white (cutCore `saidOf`) and a plan's beats at a word
(`saidShare`, `pauseIn` in the film's plan) read it. A plan that puts something in a pause: `const quiet = pauseIn(c, 0)`, then the plan's second is `c.white + quiet.from`, in a
scene whose action ends with the line (so it is played at its own speed). The dashboards line's two pauses are measured too (0.64 s and 0.70 s), so "daily", "weekly" and
"monthly" are outlined where he says them.

The film is 133.6 s with the narrator (the pause adds 3.2 s to that line), 159.5 s without (there the lesson is heard once the screen's own sentence has been said). Voices made:
the narrator's `divided`. The mobile film and the key-words telling are the same plan.

### Training Innovation: the Timeline is full of people, has no Positions column, and its day is the 5th (the user, 2026-11-28: "the personal board timeline add more people to fill the dashboard and remove positions and for the day highlight the 5th day"; the plan walked as data in node, files parse, NOT run in a browser, looked at or played)

Only this film's Timeline (Overview › Personal Board › Timeline, components/sections/CoachingStage.jsx): Automated Coaching's page and film are as they were (both changes are
additive, asked for by the film's own state).

- **More people.** Ten in place of the section's five (`TIMELINE_PEOPLE`, lib/remotion/microTrainingCut.mjs → CoachingStage `state.staff`): Anna F, Ben R (second, opened), Carla M,
  Leo T, Dan K, Emily C, Marco D, Nina P, Omar S, Priya K. Ben R's six rows and the nine others are the page's fifteen rows of 37 px under its header. The mobile film's card shows
  the first eight (`staff` of `CoachingTimeCard`: the card is then as tall as they make it, 1087 of the stage's 1100 px).
- **No Positions column.** `state.positions: false` → `.sec-co-tl.is-nopos` (components/sections/automated-coaching.css): the column's cells are not there and the names take
  its room (352 + 132 = 484 px), so the 31 days are exactly where they were and every box, underline and tag over them holds.
- **The day is the 5th.** `DAY = 5` (it was the 1st): the outline at "daily", the tag over it ("Saturday, Sep 5: 2 lessons · under 2 min": the weekday is the calendar's, September
  2026), the two lessons of "on this day, only these two lessons are assigned" and their "< 1 min" tags. Ben R's lessons were moved so that the 5th has exactly two
  (`BEN_LESSONS`): Stock Shelving on the 5th, 12th, 19th, 26th (the lesson whose repetition is shown: four days now), Allergen Awareness (the critical one) on the 1st, 5th, 8th,
  12th, 15th, 19th, 22nd, 26th, 29th. The first week still has 5 lessons; the month has 23 (it had 24), so the tag that adds up ends at "23 lessons a month ≈ 3.8 hours a year".

Same words, same voice, same length (133.6 s with the narrator).

### Training Innovation: the records are the report, opened level by level, grouped and searched (the user, 2026-11-28: "the report should be from Training records can be readily retrieved, over any time period. also make sure to show multiple levels, with different search types and group by like we have in all videos operations"; the plan walked as data in node, files parse, NOT run in a browser, looked at or played)

Scenes 15 to 17 of the film are ONE page now, the Training Summary report, from the line "Training records can be readily retrieved, over any time period" on. The Personal
Board's History that held scenes 15 and 16 is no longer in the film, and the report is no longer Data & AI's one-level page.

| The narrator's line | What the film does |
| --- | --- |
| "Training records can be readily retrieved, over any time period." | The Reports page comes in over the phone; the cursor picks Training Summary (its side panel slides in), then Open: the report. At "over": its dates are outlined. |
| "Each record shows when a training was performed, and the duration it took to complete it." | MULTIPLE LEVELS, as Reporting & AI's film opens its report: the cursor opens West Location, its Kitchen team, Ben Rivera, his Stock Shelving, each level's rows coming in under it. Under the lesson, a row each time he took it. "when": the Performed At column outlined; "the duration": the Duration column. |
| "Training records can be useful to improve curriculums, and to comply with regulatory audits." | GROUP BY AND SEARCH, as Live Oversight's film has them: the cursor opens the toolbar's Group by (Unit, Team, Person, Mission) and picks Mission: the list is the lessons; the one fewer people close (Knife Safety, 72%) is outlined. Then the Name column's dots: its menu opens, "Ben Rivera" is typed in its keyword, Apply: the list is his lessons, all closed, a Table Filter line over it, outlined. |

- **The page** is components/remotion/MicroTrainingReport.jsx (`TrainingReport`): the web app's Data Board with the pieces every Data Board has (components/DataReport.jsx:
  the sidebar, the head, the toolbar, `Toggle`, `Pct`; components/UsageReport.jsx `GroupMenu`), edge to edge over the band. The Name column's menu is `ReportMenu`, in the
  film's layer over the art, put under that column's dots where the picture has them (`.rc-wm-cm`, components/remotion/MicroTrainingCut.css). The Reports page before it is
  still Data & AI's (components/sections/TrainingDataStage.jsx, page 'list').
- **Its numbers are the film's own and add up** (`REPORT_DATA`, lib/remotion/microTrainingCut.mjs): Ben Rivera's four lessons and their 23 postings are the Timeline's
  (`BEN_LESSONS`), the four times he took Stock Shelving are that lesson's days (the 5th, 12th, 19th, 26th, each under a minute), his team is the sum of its people (96), the
  location the sum of its teams (412). Change `BEN_LESSONS` and the report follows.
- **The plan** (the same file): `B.reports`, `B.pick`, `B.openReport`, `B.range`; `B.lv` (the four levels); `B.whenCol`, `B.durCol`; `B.groupOpen`, `B.groupPick`, `B.lowLesson`;
  `B.menuOpen`, `B.typed`, `B.apply`, `B.mine`. The state is `stateAt(t).reports.report`: `open` and `rows` (a level, 0 to 1), `group`, `groupMenu`, `swap` (the list changed for
  the lessons), `menu` {kw typed so far}, `filtered` (the list changed for the one person's): each change of list fades it out and in.
- **The mobile film**: `TrainingReportCard` (the same file): the desktop first, then a card in Data & AI's shell (`Shell` of components/remotion/TrainingDataCompact.jsx, now
  exported) with the names and three columns, the levels opening under one another, the lesson's records as rows of their own, the dates and Group by on a line over the table;
  the same names for what is pressed and outlined.

These three scenes are busy: the narrator's lines are short for what they show, so the film plays them 1.25, 1.7 and 1.6 times faster than its own speed (it may play a scene up
to 2.5 times faster before the scene outlasts the voice). A longer line, or one step fewer, calms them. Same words, same voice, same length (133.6 s with the narrator).

### Training Innovation: Group by and the search after "regulatory audits", with their own lines; an introduction is a title in the middle (the user, 2026-11-28; voices made, the plan walked as data in node, files parse, NOT run in a browser, looked at or played)

"do not show group by etc.. here: Training records can be useful to improve curriculums, and to comply with regulatory audits. show it after it, and say something about it like
the old videos. also titles that are like introduction should be in center even in the middle of video like Training can also be automated in reaction to events".

**1 · Under "improve curriculums, and comply with regulatory audits" nothing is pressed.** The report stays as the line before opened it (the location, the team, Ben Rivera,
Stock Shelving, the times he took it); at "curriculums" his lessons are outlined, at "comply" the times he took one (`B.curr`, `B.audited`; `P.repLessons`, `P.repRecords`).

**2 · Group by and the search come after it, each with a line of its own** (`byMission`, `byPerson` in lib/remotion/microTrainingCut.mjs: THESE TWO LINES ARE MINE, not the
user's script, written as Live Oversight's film says them, "Managers can search by mission", "Or they can search by person", each with what it is for):

| The narrator's line | What the film does |
| --- | --- |
| "Managers can search by mission, to see how each lesson is completed" | The cursor opens the toolbar's Group by and picks Mission: the list is the lessons; at "lesson" the one fewer people close (Knife Safety, 72%) is outlined. |
| "Or they can search by person, to see every lesson a person completed" | The cursor presses the Name column's dots: its menu opens, "Ben Rivera" is typed in its keyword, Apply: his lessons, all closed, outlined. |

On the screen (the film told without the narrator): "By mission · See How Each Lesson / Is Completed", "By person · See Every Lesson / A Person Completed"; the key words: "Search
By Mission", "Search By Person". They are retyped like any other line (the script box, the Titles tab).

**3 · A LINE THAT INTRODUCES WHAT FOLLOWS IS A TITLE IN THE MIDDLE OF THE PICTURE, also in the middle of the film (a rule for every film).** "Training can also be automated in
reaction to events" is no longer said over the test: the dashboard goes with the words before it, and the line is typed in the middle of the empty picture as the opening title
is, the yellow line travelling under it with the voice; then it goes and what it introduces comes. How: the sentence is made with `st.say(id, '', <its lines>, at)` and marked
`closing` (components/remotion/CutParts.jsx `ClosingTitle` draws any such sentence; without `stays` it goes at its `until`), then `read(c)`; its lines are `INTRO_TITLES`. As
for a closing title, the script box of its scene is the title too. Only this line is one in this film: the others each have something of their own to show. The test it
used to show (its card, its type outlined, opened) is in the next sentence's scene ("... when Tests are answered incorrectly"), where the test's page goes up to question 1 as
it opens, with no swipe.

The film is 144.6 s with the narrator (it was 133.6 s: the two new lines), 173.5 s without. Voices made: the narrator's `byMission`, `byPerson`; the other film's `reactive`
(it now says the title), `byMission`, `byPerson`. The three report scenes now play at 1.25, 1.7 and 1.0 times the film's speed, the two new ones at 1.05 and 1.1.

### Training Innovation told step by step (the user, 2026-11-28/29; all voices made, the plan walked as data in node, files parse, NOT run in a browser, looked at or played)

"make the narator talks in details clean and clear, like here he say something like you can see different locations within each location u see each ... then within each u
see each ... and so on", "u can group by mission, within each u see different performers and show them", "of course u have to totally change the way I said to a better way.
redo the whole video same way where we talk cleaner and step by step even for checklist like we did it before where we go step by step, everything step by step", "when u go
to a different mission maybe don't open it in a phone, show the mission chip in a phone but on click show a mission outside phone maybe"; and, the turn before, "here show me an
audio (text because of translation) instead of video" (the translate line), "when going to a different mission make it look better, like a clear transition ... in between show
nothing", "the group by there is multiple way to group, so show by mission but make narrator say all".

**The narrator's lines are now mine** (`NARRATION`, lib/remotion/microTrainingCut.mjs), written from the user's script, its ideas in its order, ONE STEP A CLAUSE, the action
of each at its word (`saidAt(c, own, word, or, nth)`: `nth`, the word's nth time in the line). Kept as they were: the title, the dashboards line the user retyped, the three
statements of the day, the critical lesson, the introduction title, the closing title. Sentences that did two things are two now: 30 sentences, 200.4 s with the narrator
(it was 144.6), 207.0 s without.

| Sentence | The narrator | What the film does at his words |
| --- | --- | --- |
| postponed | "But when work fills the week, training is pushed back, pushed back again, and finally skipped" | the week fills; Training hops, hops again, falls out |
| brief | "Taskmaverick breaks one long course into short lessons, spread across the week, so training actually gets done" | the block breaks; the lessons slide into the days; a check on each |
| assigned | "Each lesson is sent as a mission, straight to the person's board" | the phone comes; "sent": the card is posted; "mission": its type outlined; "board": pressed |
| divided | "A lesson can be read as text, heard as audio, [pause 3] or watched as a video" | the three lessons on one page: text outlined, audio pressed and heard in the pause, video pressed |
| seconds | "Each lesson takes only a few seconds, and then it is straight back to work" | "back": Back pressed; the mission goes, nothing, the phone comes back with his work |
| repetition | "Repetition helps people remember, so a lesson can come back every week" | "lesson": its name underlined; "come back every week": its days, one by one |
| tests | "A test can be sent to anyone, as a mission" | the test's card, its type outlined; "mission": pressed; it opens outside the phone |
| wrong | "Each wrong answer automatically assigns its lesson, one for every mistake" | "wrong": question 1 wrong, its lesson pops level with it; "one": question 2, a second lesson |
| audits | "An audit can be sent the same way, as a mission on the board" | the audit's card, its type; "board": pressed; it opens outside the phone, its page going up by itself |
| auditFail | "A failed item automatically assigns a lesson, to each person concerned" | "failed": Fail pressed; "lesson": a lesson to one person; "each person": a second |
| checklists | "A checklist can be sent as a mission too, with training built in" | the checklist's card, its type; "training": pressed; it opens outside the phone |
| steps | "Each step is completed in turn, [pause 1] and right before a critical step, a short training refreshes the team" | steps 1, 2, 3 answered Yes one by one; the page goes up; "critical": step 4's training outlined; "training": pressed, the lesson opens |
| translate | "Any training can be translated instantly, at the press of a button" | "press": the language button; the audio lesson's words turn Spanish, "Spanish" over them, the cursor goes to them, outlined |
| quiz | "To complete the training, a quiz can be required" | the quiz under the lesson, outlined; "can be required": two statements ticked |
| fail | "If the quiz is failed, the lesson stays open, until the right answers are given, and the quiz is passed" | "failed": Submit, the failed note; "until the right answers": the wrong one unticked, the right one ticked; "passed": Submit, the passed note |
| records | "Training records are always one click away, in the training report, for any time period" | Reports; "training report": Training Summary, Open; "period": the dates |
| levels | "The report shows each location, within each location, every team, within each team, every person, and for each person, every lesson" | locations outlined; West Location opened, its teams; Kitchen, its people; Ben Rivera, his lessons |
| performed | "Each lesson lists every time it was taken, when it was performed, and how long it took" | Stock Shelving opened: its records; Performed At; Duration |
| useful | "These records help improve the curriculum, and prove compliance in regulatory audits" | nothing pressed: his lessons, then his records, outlined |
| groups | "The report can also be grouped by location, by team, by person, or by mission" | Group by opened; Unit, Team, Person outlined as he names them; Mission picked |
| byMission | "By mission, each lesson opens to every person who completed it" | Stock Shelving opened: everyone who performed it (eight of 38), outlined |
| byPerson | "And a search for any name shows every lesson that person completed" | the Name column's menu, "Ben Rivera" typed, Apply: his lessons, outlined |
| knowledge | "While teams are working, information is always at hand, in the Knowledge Base" | "always": Menu; "Knowledge": Knowledge Base |

**A mission opens outside the phone** (`SWAP` {gone, gap, in} and `swapIn(at)` in the plan; `Swap` in components/remotion/MicroTrainingCut.jsx; `Device bare` in
components/remotion/SectionParts.jsx, `.rc-sp-device.is-bare` in SectionParts.css): its card is on his board in his phone; pressed, the phone fades out (0.4 s), there is
nothing for 0.25 s, and the mission fades in by itself at the same place and size: the phone's screen with no frame, no edge, no status bar or island, its top 46 px cut, round
corners, a shadow. Its content is laid out exactly as in the phone, so the arrows, the measured answers and the outlines hold. Back: the same the other way. Nothing is swiped
any more: the test's, the audit's and the checklist's pages go up by themselves.

**The checklist's lesson is one page** (`shelfAt`): an audio lesson WITH ITS WORDS (`showText`; translated: `lang` "Spanish", SectionParts `LessonTile`) and the QUIZ under it
(a quiz tile is new in `LessonTile`: question, statements, note, Submit & Close; `passed` turns the note green). The checklist's steps are answered one by one
(LearningStage `answered`, `answering`, `yes-<n>`: additive, a film that gives none has all three answered as before). The report's lessons, grouped by mission, open to
their performers (`REPORT_DATA.openLesson`, `.performers`; MicroTrainingReport.jsx `Lessons`, the mobile card too; the mobile card's folds are named `teams-block`,
`people-block`, `missions-block` like the page's blocks).

**Pauses** in the new lines are measured in the audio (ffmpeg) like the others; the long one in `divided` is where the audio lesson is heard. Every action was compared with
its word as data: all within about 0.4 s, the audio press 0.8 s after "heard" (it waits for the pause, by design). The scenes play at 1.0 to 1.2 times the film's speed,
except the user's own "Each one will take less than one minute" (1.44: its line is short for its two tags).

Not done: nothing was played, rendered or looked at; the mobile film and the key-words telling are the same plan, laid out by the same component.

### Training Innovation: the main script back word for word, steps only between its lines, the intro as it was (the user, 2026-11-30; voices made, the plan walked as data in node, files parse, NOT run in a browser, looked at or played)

"do not change the main script, just add the in between steps where we talk about the steps. revert the intro to what we had before". It REPLACES the script of the section
above ("told step by step"); what that section says of the missions opening outside the phone, the checklist's steps, the audio lesson and quiz page and the report stands.

- **The user's lines are said word for word again** (`NARRATION`: compared with the copy from before the step-by-step version, every one of them is the same): postponed,
  brief, divided, seconds, the dashboards line (as retyped on the page), the day / minute / overtime statements, repetition, critical, the introduction title, tests, audits,
  checklists, translate, quiz, fail, records, performed, useful, knowledge, the closing title.
- **The steps between them are mine** (marked `// STEP` in `NARRATION`), each where the picture shows steps the script does not talk about:
  `testOpen` "For example, a test can be sent as a mission"; `auditOpen` "An audit can be sent the same way, as a mission on the board"; `checkOpen` "And a checklist can be
  sent as a mission too"; `steps` "Its steps are completed one by one, down to the critical one"; `retry` "With the right answers, the quiz is passed" (after the failed
  quiz); `levels` (the report's levels, one by one); `groups`, `byMission`, `byPerson` (Group by named in full, by mission to its performers, the search).
- **The intro is as it was** (from the copy taken before the step-by-step version): the drawn week at the user's words ("postponed", "ignored", "brief", "effective"), then his
  phone, the micro-lesson's type outlined, opened INSIDE his phone on its one page (text at "text", audio pressed and heard at "audio", video at "video"), Back at "minimize".
  The `assigned` sentence is gone. The missions after it (the test, the audit, the checklist) still open outside the phone.
- The user's lines' actions are placed at their own words: the test's two wrong answers at "when" and "incorrectly", the audit's Fail at "when", its lessons at "uncover" and
  "failures", the training pressed at "refresh", the language at "press", the quiz's answers at "required", Submit at "Quiz", the report opened at "records", its dates at
  "over", the lesson opened at "record", Performed At at "performed", Duration at "duration", the outlines at "curriculums" and "comply", Menu at "accessible".

31 sentences, 187.8 s with the narrator (207.1 s without). Every scene plays at 1.0 to 1.2 times the film's speed except the user's own "Each one will take less than one
minute" (1.44); the intro's speeds are the ones it had before (1.18, 1.25).

### Training Innovation: real photographs and missions any business has (the user, 2026-11-30; the clip and the photos made, the lesson's voice made, the plan walked as data in node, files parse, NOT run in a browser, looked at or played)

"please redo all missions art like images and videos to be something much better actually talking about what we are doing, obviously I need something that any buisness can
relate too, it's not like u show a fridge ... for safety something like fire estinguisher in wall with notes is good ... use gpt chrome for realistic picture", then, of a first
picture with labels drawn on it: "make sure it's realistic no UI over it and do whatever u think is great for the videos".

- **The pictures are photographs made with ChatGPT in the user's Chrome, nothing drawn over them**; words in a picture only as a real sign or poster on a wall. The same man
  (the film's Ben R) in the ones with a person. In `public/storyboard-art/` (and the videos project's): `mt-extinguisher-wall.jpg` (an extinguisher on its bracket, its green
  sign, a printed "How to use a fire extinguisher" P.A.S.S. poster beside it), `mt-pull-pin.jpg`, `mt-aim-fire.jpg` (a training fire in a metal tray), `mt-extinguisher-check.jpg`
  (the gauge in the green, the tag signed), `mt-exit-blocked.jpg` (a green EXIT sign over a door blocked by boxes and a hand truck), `mt-safe-lifting.jpg` (lifting a box with the
  knees bent, the back straight, the box close).
- **The micro-lesson is Fire Safety** (it was Stock Shelving): "Where It Is" (text), "How To Use It" (audio, heard in the lesson voice: "Pull the pin, then aim at the base of
  the fire.", `fire-pass-en-1`, 2.67 s, inside the narrator's [pause 3]), "Fire Drill" (video): **`mt-fire-drill.mp4`**, 7.1 s, 1280 x 720, four of the photographs pushed in
  slowly and cross-faded (the wall and its poster, the pin, the aim, the check); its poster `mt-fire-drill.jpg` is its first frame. The ~4 s the film plays are the wall, the pin
  and the aim. Made by a PIL script piping frames into the Remotion ffmpeg (that ffmpeg has no zoompan / xfade / rawvideo: frames go in as BMP through `image2pipe`).
- **The test is a Workplace Safety Test** (the plan's `TEST`, `TEST_ANSWERS`; it was the Food Safety Test): spills, when a hazard is reported, fire exits; its wrong answers
  raise "Spill Cleanup" and "Reporting Hazards". **The audit is a Workplace Safety Audit** (`AUDIT_COPY`): question 2 is "Fire exits are clear.", its photo the blocked exit, its
  Fail raises "Clear Exit Routes". **The checklist is a closing checklist any business has** (`WORK_COPY`): lights, windows, walkways; step 4 "Store the delivery boxes." with the
  training "Lifting Safely" (its tile the lifting photo; its audio lesson and quiz the film's own, in Spanish once translated).
- The Timeline, the report and the tablet follow: Fire Safety and Emergency Procedures (the critical one) in Ben R's lessons, the report's team Operations, its locations and
  lessons without food, the tablet's board "Operations Team". The narrator's lines did not change (no voice to make). The Reports page's own list (Data & AI's) is unchanged.
- `ReactiveStage` `AuditPanel` and `LearningStage` `Work` take `s.copy` (their words and picture, the ids unchanged): additive, the other films keep the door hinges and the
  kitchen. Their other films still have their food pictures (the shelving clip, the hinge).

### Training Innovation: the video, then the audio last; the Timeline full to its edge; most lessons once or twice a month (the user, 2026-11-30; the narrator's line made again, the plan walked as data in node, files parse, NOT run in a browser, looked at or played)

Three comments, with a picture of the lesson page (the video playing) and one of Ben R's rows on the Timeline: "here do the video then finish with audio", "in under a minute
section dashboard show the whole dashboard with timelines and finish with two persons at the bottom with no white blank space", "most missions are just 1 - 2 repeated except
the ones we highlighted to show repition and critical lesson".

- **The page is text, video, audio** (`LESSONS`: "Where It Is" 1/3, "Fire Drill" 2/3, "How To Use It" 3/3). "text": the text outlined; "or video": the video's play pressed,
  it plays for 2 s (`VIDEO_SEEN` 1.7 after its press has popped); then the cursor glides down to the audio's play (the video stops) and the lesson is HEARD in the pause at
  the END of his line; the audio stays outlined until Back at "minimize". **His words did not change; only my pause moved**: "... assigned as text, audio, or video [pause 5]"
  (it was "... text, audio, [pause 3] or video"). Measured: the line 10.79 s, its silence 5.25 to 10.73; the lesson heard 22.61 to 25.28 in the film, inside it; his next line at
  27.34. The film is 190.0 s with the narrator.
- **A pause can end a line, and can be longer than 3 s** (lib/remotion/efficiencyVoice.mjs `spokenOf`, `BREAK_MAX`; lib/remotion/cutVoiceMake.mjs `measurePauses`, `silencesOf`):
  ElevenLabs makes a break of 3 s at most (a "[pause 5]" sent as one break came out 3.35 s), so a longer pause is sent as several breaks one after the other (3 s + 2 s), and
  the pause finder takes breaks side by side as ONE pause; a line ending with a pause has its full stop before the break, and its last silence (running to the file's end) is
  that pause. Pauses of 3 s or less are sent exactly as before (no other line's voice changed).
- **The Timeline is full to its bottom edge** (`DESK_PEOPLE`, `DESK_OPENED`, `DESK_LESSONS`; CoachingStage `s.opened`, additive): five people, Anna F, Ben R and Carla M OPENED
  with their lessons, Leo T and Dan K closed at the bottom: 16 rows of 37 px under 162 px of bars and header, 754 px on the 744 px page, the last row clipped by the page's edge
  (it was 15 rows, 717 px: 27 px of white). Ben R's six rows start under Anna F's four (`BEN_TOP`, `PICKS`' top 184). The mobile film's card keeps its own people.
- **Most lessons come once or twice a month**: Ben R's Hand Washing twice (2nd, 16th), Safe Lifting once (10th); only Fire Safety (every week: repetition) and Emergency
  Procedures (twice a week: critical) repeat more. Anna F's, Carla M's and the closed two's lessons are once or twice. His month is 16 lessons (it was 23): the week's and the
  month's tags, the "adds up" tag (≈ 2.7 hours a year) and the report's numbers follow by themselves.
- **ONE person's timeline, the same day** (the user, of the page with three people opened: "bro just one person's timeline not three, but the one person has a lot of missions
  to fill the dashboard until last two lines with other persons"): Ben R is FIRST and the only one opened, with TWELVE lessons (`BEN_LESSONS`: the film's four first, Fire
  Safety and Emergency Procedures at their places, then First Aid, Customer Service, Data Privacy, Ladder Safety, Spill Cleanup, Reporting Hazards, Clear Exit Routes, Workplace
  Respect, each once or twice, none on the 5th); Anna F and Carla M closed are the last two lines (`DESK_PEOPLE`); still 16 rows, the last clipped by the page's edge. The
  day / week / month outlines cover his 14 rows from the header down (`PICKS`). His month is 29 lessons (≈ 4.8 hours a year on the "adds up" tag; the report's numbers follow).
  The mobile film's card shows his first four lessons only (twelve do not fit its frame), so its group's total there is 16, not the 29 the tag says. CoachingStage is back as
  it was (no `s.opened`).
- **Every other lesson comes ONCE** (the user, the same day: "show only 1 time where the mission is triggered just one time, and only show repetition and critical mission as
  it is now but the others all just 1"): Ben R's ten other lessons are on one day each, spread over the month (2, 3, 7, 10, 14, 17, 20, 23, 27, 30), none on the 5th; Fire
  Safety (every week) and Emergency Procedures (twice a week) as they were. His month is 23 lessons (≈ 3.8 hours a year on the "adds up" tag).
- **How long each lesson took, at the phone's right** (the user, the same day, of the board after Back, "a few seconds, to minimize time away": "here show some UI on the right
  showing how much time each one took to complete"): as the narrator says "lesson", a card pops at the phone's right (`TIMES_AT`: x of the words, y 200, seen 1.383 times its
  own px, the phone's UI size): the mission (logo, "Media", "Completed", Fire Safety, "Time taken by Ben R"), a row a lesson in the page's order (its count, its name, its kind's
  colored square with the lesson page's icon, the time it took counting up, a green check: 00:00:18, 00:00:27, 00:00:23, `TOOK`), then "Total time" in a closed mission's gray
  pill, 00:01:08. It stays through Back and the outlined work, and goes with the sentence. The words of that sentence stand down right of the phone, under it (`downBeside`).
  The mobile film: the card over the empty lower part of his board, centered, once Back has been pressed (`MOB_TIMES`). `LessonTimes`, `.rc-wm-times*` (MicroTrainingCut.jsx /
  .css); SectionParts' `TagIcon` is exported for it.

### Training Innovation: the checklist's training opens in place; the Reports page is talked about first (the user, 2026-11-30; the plan walked as data in node, files parse, NOT run in a browser, looked at or played; the new line's VOICE NOT MADE: ElevenLabs refused, a failed payment on the account)

- **The training opens in place, as Improved Quality's does** ("here I don't like it, make it like improved quality with a video expanding then the quiz under it, with
  translation on top without going to a different screen"): nothing opens over the checklist any more (the lesson `LessonMission` over it, `SHELF`, `shelfAt` are gone).
  "refresh": the tile's play pressed, a player EXPANDS UNDER STEP 4's TILE and plays `public/storyboard-art/mt-safe-lifting.mp4` (8.4 s, `LIFT`: three photographs made with
  ChatGPT in the user's Chrome, the same man: knees bent to grip the box, carried close to his chest, set down on a low shelf; pushed in and cross-faded), a subtitle line under
  it following the shots; "press": ES at the TOP of the mission, in its header (`.iq2-m-translate`), and the whole checklist turns Spanish, its subtitle too (a Spanish copy
  fading in over it in a layer of its own, `work-es`), the subtitle outlined; the video still playing. At the quiz's line EN is pressed again (a quiz is passed in English), the
  QUIZ EXPANDS UNDER THE VIDEO (Improved Quality's `.iq2-m-quiz`: True / False a statement) and the page goes up to show it (`PanelScroll` takes a list of places: the one
  that goes furthest); the three answered, the second wrong, Submit, the failed note; the second changed, Submit, the passed note. `LearningStage` `Work` takes `copy.lesson`,
  `copy.es`, `lang`, `video`, `quiz`, `videoNode`, `translating` (additive; `.sec-le-subs`, `.sec-le-qnote` in learning-efficiency.css); `WORK_COPY`, `LIFT`, `QUIZ` in the plan.
- **The Reports page is talked about before anything is pressed** ("here in reports actually talk about what the user is seeing, like don't straight go to whatever is next"):
  a STEP line of mine before the user's "Training records can be readily retrieved ...": `reportsPage` "Every report is saved on the Reports page, [pause] with its tag, [pause]
  and who created it"; the page comes in with it and its Name, Tag and Created By columns are outlined whole, one after the other, as he names them (`LIST_COLS`,
  `B.listCols`; empty boxes over the columns, `picks` of TrainingDataStage `ReportsList` and TrainingDataCompact `ReportsCard`, additive); then the user's line clicks Training
  Summary as before. The film has its own list of saved reports (`REPORT_LIST`: nothing about food). Plain words "All reports / Every Report On One Page", key words "Every
  Report, One Page". **Its voice is not made**: ElevenLabs answered 401, "Your subscription has a failed or incomplete payment"; until it is, that line is silent and timed by
  its letters (199.7 s with the narrator by that estimate). Once the invoice is paid: `npm run gen:voice -- --video website-micro-training --layout narrator` and `--layout plain`.
- **A mission opened from his phone: the phone goes, then its card expands into the mission** (the user, the same day, with two pictures: the audit over the ghost of the next
  phone, and the checklist starting under an empty strip where the phone's status bar had been: "missions without phone should be presented as follows: a cursor comes click
  on mission then the phone fully disappears then the mission chip itself expands to the mission, also fix the issue in image, move it up to be same as phone covering the
  whole space"). The test, the audit and the checklist: the cursor presses the card; the mission is there at once over it, closed to its summary chip where the card is; the
  phone fades out FULLY under it; then the chip EXPANDS into the whole mission (`SWAP` {press, gone, gap, in}, `opened`, `boardOf`, `expandOf` in the plan). The mission is no
  longer a phone with no frame (`Device bare`, whose screen began under the status bar): it is a box AS BIG AS THE PHONE (`.rc-wm-full`), its panel laid out to fill it
  (`FULL`), its chip starting where the board's first card is (`CARD_MID` 234 phone px, read off the film's picture: an estimate; `FROM`). The shared panels take `from`
  (trainingParts `Panel`, ReactiveStage `AuditPanel` through `s.from`, LearningStage `Work` `s.from`: additive). And the next mission's phone comes in only once the mission
  before has gone (`auditOp`, `workOp` start `XF` later; their type outlined once their phone is in): checked as data, no moment shows two of them.
- **The card you click is the one that expands, and the mission is not trimmed** (the user, the same hour: "fix it it looks trimmed", then, of the mission's own summary
  that stood in for the card, higher and wider than it: "this mission chips has a different position, I want to be exactly the one we click it is the one I want it to be
  expanded"). The panels are scaled about their middle (`.iq2-mission` `transform-origin: 50% 50%`), so `FULL` is put as `IN_PHONE` is (left 20.5, top 40.9 in the phone's px);
  at 0, 0 it stood 41 px too high and 20 px too far left, cut by the picture's top. And the morph is a container transform now (`Swap` in MicroTrainingCut.jsx): over the
  phone, the phone drawn again with only the clicked card seen (`.rc-wm-cardonly`: `visibility` hides the rest, the card puts itself back), the very same card in the very
  same place, stays while the phone fades out; then the mission's box, clipped to that card's box (measured on the copy each picture), opens to the phone's whole box as
  `expand` goes 0 to 1, its corners 10 to 20 px, the card fading out over the first 45 % of it (`MORPH`). The panels' own expand is 1; the `from` I had added to the shared
  panels is taken out again.

### Website videos: Certification Tracking and Workflow Automation (the user, 2026-11-30; files parse, both plans walked as data in node with no error, registered, NOT run in a browser, looked at, played or rendered; NO VOICE: ElevenLabs refuses, a failed payment on the account)

"please reread the script and make sure we are following the same thing in training and do now certification and workflow from what we have in
http://localhost:3001/storyboard?video=all-videos and make sure it's same style as training innovation where we go step by step" (the narration: "Website Narration (November 25,
2026) (2).docx", its sections "Certification Tracking" and "Workflow Automation").

- **Training Innovation against the script:** every line of its section is said word for word and in order, with my step lines between them; the only differences are the user's
  own, made on the page: the dashboards line retyped ("For any given time period, the workload can be distributed ..."), "A few micro-lessons per day can add up ..." replaced
  by their three statements (day, minute, over time), and their "Critical lessons can be repeated more often ...". Kept as they are.
- **Certification Tracking** (`website-certification`, `CT-Cut`): lib/remotion/certTrackingCut.mjs + components/remotion/CertTrackingCut.jsx (+ `.css`, `.rc-ct-*`). The 13
  lines word for word (the first the opening title, the last a closing title) and six step lines (`page`, `active`, `added`, `taskSteps`, `posted`, `renew`). A drawn clipboard
  for "manually track them"; the Certifications page edge to edge (its Status column named before anything is pressed); Ben R's Workplace Safety Certification opened to its
  courses and a course to its lessons; his phone over the page, the lessons closed, the certificate Active; a CPR card uploaded and a Fire Drill Walkthrough checklist done
  (each a card with its type outlined, then opened by Training Innovation's `Swap`), joining the certificate; each item's Validity; the renewal notified (an arrow from its
  Notification Period to the phone), posted, running late, a Renewal Delay ticket to Dan K; the renewal uploaded, three of his certificates updated together. 127.6 s with the
  narrator by the letters' estimate. Additive props on CertificationStage.jsx (`s.rows`, `s.courses`, `s.cols`, `s.panel`, `ROW_ICON.License`) and CertificationCompact.jsx
  (`CertsCard`'s `list`, `courses`, `short`, `fold`, `named`, `marks`, `over`): their defaults draw what they drew; Automated Certification builds as before.
- **Workflow Automation** (`website-workflow`, `WA-Cut`): lib/remotion/workflowCut.mjs + components/remotion/WorkflowCut.jsx (+ `.css`, `.rc-wa-*`). The 32 lines word for
  word and two step lines (`checkOpen`, `planTeams`); four lines are centered titles (no need, guides, processes, leadership). Three phones (missions to individuals), the team's
  tablet (posted for teams), a mission aging into a ticket, Ben R claiming (his name stamped), execution times (too short, too long, best and worst names), points, the
  Knowledge Base, a checklist opened from his phone, translated and its training expanding in place, the planning page (locations, teams, hours, the busiest and the
  lightest), recurring and triggered missions, an On-Demand request and its response time, a visitor's QR scan, a process posting three missions at once, then in a sequence
  and on a condition, the tablet's Closed / Claimed / Open columns, Ben R closing and claiming the next, a drawn day whose idle gaps close. 228.6 s with the narrator by the
  estimate. No shared stage edited (PlanningStage's own `data` prop carries its names).
- **Registered as Training Innovation is:** lib/remotion/cuts.mjs, components/remotion/index.js, `VOICED_BOARDS` (lib/remotion/cutTitles.mjs), the looks `remotion`,
  `remotion-narrator`, `remotion-mobile` (lib/storyboardVariations.mjs), the page's list (lib/storyboardWebsiteVideos.mjs), their stylesheets in components/Storyboard.jsx; on
  each board Variation 2 (the film), Variation 3 (the narrator's, it plays), v4 (Mobile, vertical); the render project D:\Documents\Saas\videos (src/ctcut, src/wacut, Root.tsx:
  `CT-Cut`, `-Narrator`, `-Narrator-Mobile`, the same for `WA-Cut`; `npm run render:ct-cut-narrator`, `render:wa-cut-narrator` ...). **The landing page plays them** for its
  Certification and Workflow sections (lib/chapters.js, components/landingFilmLoaders.js), in place of Automated Certification's and Increased Efficiency's films.
- **Voices made** (the same evening, the user: "I paid elevenlabs fix sound"): both layouts of `website-certification` and `website-workflow`, and Training Innovation's
  missing lines (its retyped dashboards line, the Reports line); the scenes retimed themselves: Certification 103.0 s, Workflow 196.2 s, Training Innovation 198.8 s with
  the narrator. Auditing Effectively's were not made then (it was disabled); they are since 2026-12-03, in Marie's voice, and the film is back on the page since 2026-12-04
  ("Auditing Effectively redone, and its motion look", at the end of this file).
- **Workflow Automation's team board is Increased Efficiency's, exactly** (the user, the same day, of its names outlined by small yellow rings: "fix highlighting here, by doing
  what we did in increased effeciency exactly!!!!! why you don't follow our old videos, pplease do the same whenever u have a change in all the three new videos, like the 4
  missions then they go inside tablet then we zoom in to what we highlight"; the plan walked as data, files parse and bundle, NOT looked at or played). Scenes 5 to 14 are drawn
  with Increased Efficiency's own pieces (components/remotion/EfficiencyRedo.jsx `Tablet` and `Card`, now exported; lib/remotion/workflowCut.mjs `ie`, `IE`): the four missions
  posted ALONE and big (its `FLOAT` column at 1.47 times, 0.5 s apart), the tablet coming in round them at "team boards" and the four landing in Open; the camera closer on Open
  for the aging (the top timer pops and stays big), back to the whole tablet for the ticket and the claim (Ben R's name stamped, popping onto its yellow strip), closer on Claimed
  and Closed with Open darkened for "recognized" (every name pops and stays, bold, on its strip), the execution timers (all, then only the short one, then the long one), the best
  and the worst names; back for the points, which pop in. Nothing is outlined on the board any more. From the Knowledge Base on the tablet is MotionTablet (the same board, same
  place) with a camera of its own (`tabCamAt`): closer on the request for its response time, closer on Closed, Claimed, Open as "done / being done / remains due" are named;
  their outlines are gone too. The Knowledge Base scene now opens Onboarding and plays its video, as Improved Quality's does. Rule for the new films: a scene an old film has is
  shown that film's way, with its pieces (memory `film-follow-old-videos`).
- **Short and long executions raise their concerns, as Exception Management shows it** (the user: "what about raising concerns for long/short execution", then "find the video
  about raising concerns about quality I think it's a ticket", and "change color of timers to orange instead of yellow like the old videos ... like the highlight color"; the
  plan walked as data, files bundle, NOT looked at or played). Exception Management's "Based On Unreasonable Executions" ("Execution timer on Clean Room showing 1 min ... leads
  to ticket 'Quality Concern'"): "short": the tablet goes, Check The Lights (48 s) glides out of its place to the left, ALONE, its execution time outlined; "concerns": the
  Quality Concern ticket pops at its right under the manager's section (the Operations ticket board's name in the ticket's color and its Open tab, counting: Exception
  Management's `TAB`), an arrow out of the mission, outlined. "long": a change of screen, Receive The Delivery (2 h 41 min) where the first was; "indicate": an Efficiency
  Concern. The tablet comes back for the best and the worst. Scene 7's ticket is now Exception Management's own "Performance Delays" ("Restock Shelves has been open for too
  long.") under the same manager's section (Open - 1, then 2, then 3). The execution timers' strip on the board is ORANGE (`EXEC_STRIP` #ffa126, Increased Efficiency's Variation
  7), the names' stays yellow. The narrator's lines did not change. `Concern`, `Manager` in WorkflowCut.jsx; `concern`, `B.sLift`, `B.qAlert`, `B.lSwap`, `B.eAlert` in the plan.
- **The tablet stays for the concerns** (the user: "keep tablet, just move it to the left then show the ticket raised, by an arrow from the mission that raised it"; the plan
  walked as data, files bundle, NOT looked at or played): at "short" the camera takes the whole tablet `LEFT` (214) px to the left (`LEFT_CAM`: the tablet and the ticket centered
  together), the short one's execution timer pops onto its orange strip ON the tablet, and at "concerns" the Quality Concern pops at the tablet's right (`TICKET`, 96 px from its
  frame), level with the mission, a straight arrow out of the mission's right edge (both are in Closed), the manager's section over it; at "long" that ticket and arrow go, the long
  one's timer pops, and at "indicate" the Efficiency Concern, the same way. Then the camera goes back closer on Claimed and Closed for the best and the worst. No copy of the
  mission is drawn any more (the mobile film, with no room at the tablet's right, still has the mission out alone and its ticket under it).
- **The Knowledge Base opens Workplace Safety, not Onboarding** (the user: "no keep restock shelve as we have, and replace this video with a better image and better knowledge every
  industry will relate to"; the aging ticket of Restock Shelves stays as it was): the third card of the list is Workplace Safety, "Using A Fire Extinguisher", and what plays is
  the fire drill of real photographs (public/storyboard-art/mt-fire-drill.mp4, 7.1 s: the extinguisher on its wall beside its printed P.A.S.S. poster, the pin pulled, aimed at
  the base of a fire; its first frame is its picture before it plays). It was Onboarding's "Badging In On Your First Day". components/ImprovedQualityV2Panels.jsx `KnowledgeBase`
  takes `item` {items, opened, title, src, poster, clip} (additive: every other film keeps Onboarding); WorkflowCut.jsx `KB_ITEM`; the plan's `KB_CLIP` 7.1.

### Website videos: Auditing Effectively (the user, 2026-11-30: "do the next video"; files parse and bundle, the plan walked as data in node with no error in both layouts, registered, NOT run in a browser, looked at, played or rendered; NO VOICE: ElevenLabs still answers 401, a failed payment on the account)

The next section of the narration ("Website Narration (November 25, 2026) (2).docx", "Auditing Effectively", the 25 lines from "Important Audits should never be forgotten or
ignored" to "Auditing in Taskmaverick is precise, innovative and effective") as a website video: `website-auditing`, `AE-Cut`, lib/remotion/auditingWebCut.mjs +
components/remotion/AuditingWebCut.jsx (+ `.css`, `.rc-ae-*`). Its header says, scene by scene, WHOSE WAY each scene is (the old film it copies).

- **The script word for word and in order** (checked in node against the docx), the first line the opening title, the second ("Auditing should be performed on time ...") a
  centered title, the last a closing title; four step lines of mine between them (`openAudit`, `reopen`, `eastOpen`, `southOpen`, marked `// STEP` in `NARRATION`); pauses were
  added at the ends of seven lines to give their actions room (their words unchanged). 201.6 s with the narrator, 187.9 s without, by the letters' estimate.
- **Whose way each scene is:** "assigns Audits, exactly when due": Increased Efficiency's (Dynamic Auditing's four building audits posted ALONE and big, the tablet coming in
  round them, the camera closer on Open, their timers popping; nothing outlined; `IeTablet`, `IeCard` from EfficiencyRedo.jsx, the `ie` of Workflow's plan copied). The audit
  in Ben R's phone: its card first with its type outlined, then opened by Training Innovation's `Swap`; guided step by step (three Yes, the page going up with each); photos and
  a video recorded and attached as Improved Quality's mission does (the hinge clip). The web: Live Oversight's Usage Report edge to edge (Gallery View, Group by Person /
  Mission / Checkpoint, a date range); Improved Quality's `BusinessProofs` in his phone for "from a mobile device". An issue recorded: the same audit opened again, its hazards'
  Yes at the right, the issue typed, then Requesting Maintenance's ticket level with it, a straight arrow out of the mission, under Workflow's `Manager` section ("Maintenance",
  Open - 1); Dynamic Auditing's pan from right to left to the ticket, opened in Dan K's phone, its video; Dynamic Auditing's claim and close by Dan K's avatar (`boardLayout`,
  `rideAt`, `Rider`); records: the Unit Ticket Board's History, the dashboards' way (one building opened, whole columns left to right: Closed By, Open, Duration). The Knowledge
  Base: the tablet's Menu, Workflow's `KB_ITEM` (Workplace Safety, the fire drill). The East Building Audit: Workflow's scenes 17 and 18 exactly (Learning Efficiency's `Work`:
  ES in place, EN, step 4's training video expanding and playing). The South Building Audit: Training Innovation's (Reactive Training's `AuditPanel`): the fire exits' Fail and
  its blocked-exit photo, two lessons (Carla M, Leo T) level with the Fail, a face at the right of each; then Dynamic Auditing's camera down the same tree: a written warning to
  both, a corrective mission under the Operations Team's section, closed by Dan K, an arrow down to South Building Audit-2, its date tagged "Scheduled" (Automated Coaching's
  `Tags`), then moved on three days, "Grace period · 3 days".
- **Mine, as no old film has them:** geofencing ("Each Audit can be geofenced ..."): a pill on the mission's location line, "Checking location" turning green, "On site"; then a
  location stamp ("North Building" and the time) pops on the photo and on the video, each outlined. The ticket is a free card of the tree, so it fades into Dan K's phone
  (Dynamic Auditing's way) instead of growing by `Swap`. The Usage Report shows Live Oversight's own missions and checkpoints. The mobile film's web scenes are the desktop page on
  a monitor (no card of their own yet). All of these are for the user to look at.
- **Additive exports of old films** (their own drawing unchanged): WorkflowCut.jsx `KB_ITEM`, `Line`, `Manager` (its `board` prop, default "Operations"); MicroTrainingCut.jsx
  `Person`, `Elbow`; OversightCut.jsx `Usage` (its `range` prop, default its own `RANGE`).
- **Registered as the other website videos are:** lib/remotion/cuts.mjs, components/remotion/index.js, `VOICED_BOARDS`, the looks `remotion`, `remotion-narrator`,
  `remotion-mobile`, the page's list, its stylesheet in components/Storyboard.jsx; Variation 2 (the film), Variation 3 (the narrator's, it plays), v4 (Mobile, vertical); the
  render project (src/aecut, Root.tsx `AE-Cut`, `AE-Cut-Narrator`, `AE-Cut-Narrator-Mobile`; `npm run render:ae-cut-narrator` ...). **The landing page's Auditing section plays
  it** (lib/chapters.js, components/landingFilmLoaders.js), in place of Dynamic Auditing's film.
- **To do once the ElevenLabs invoice is paid:** `npm run gen:voice -- --video website-auditing --layout narrator` and `--layout plain`.
- **(Over since 2026-12-04: the film was redone and is on the Website videos page again, see "Auditing Effectively redone, and its motion look"; the landing still plays Dynamic Auditing's film.)** **DISABLED for now (the user, the same evening: "disable it for now"): not on the Website videos page (`off: true` in lib/storyboardWebsiteVideos.mjs, filtered by `websiteGroups`) and the landing's Auditing section plays Dynamic Auditing's film again (lib/chapters.js); its files, registration, variations and render scripts are kept, the command line still takes the board. Take `off` away and put `website-auditing` back in the chapter to show it again.**

### Training Innovation after the CEO's review of 2026-11-30 (the user: "do the comments the ceo said"; checked as data in node, files bundle, NOT run in a browser, looked at or played)

What he asked and what was done is in docs/meetings/2026-11-30-ceo-review.md. In short: the opening week is a white CALENDAR (lib/remotion/microTrainingCut.mjs `WEEK`,
`WEEK_TASKS`, `WEEK_TRAINING`; components/remotion/MicroTrainingCut.jsx `WeekArt`, `.rc-wm-day` / `.rc-wm-task` in MicroTrainingCut.css); the Timeline has a camera
(components/remotion/CoachingCut.jsx `Zoomed`, exported, a shot's `cx`; the plan's `cams`, `camAt`, `shot`, `along`, `ZOOM`) and a panel of MISSION CARDS at its right (`STACK`,
`DayStack`, `.rc-wm-stack*`), repetition counted "Week 1" to "Week 4"; an opened mission outlines its type on its summary before it scrolls (`P.openKind`, `B.testType`,
`B.auditType`, `B.checkType`); the checklist's lesson flips into its quiz and back (components/sections/LearningStage.jsx `Work`'s `s.flip`, `.sec-le-flip*` in
learning-efficiency.css; `FLIP`, `B.flip1`, `B.flipBack`, `B.flip2`, `B.replay`); the order is ... critical, knowledge, reactive, checklist, audit, test, reports. 198.5 s with
the narrator. The horizontal film only has the camera and the panel; the mobile film's Timeline card is unchanged.

### Training Innovation: the micro-lesson a screen at a time, opened missions named by their type and seen whole (the user, 2026-12-01; voice made, checked as data in node, files bundle, NOT run in a browser, looked at or played)

"here start with video play it then say text show text highlight it then say or audio and that same text has audio play button to play audio. make it flip between these so we
show video we swipe up for the next thing", with the narrator's line; "also for audit, test, and checklist make them in this order instead: checklist audit then test and instead
of saying mission details say what type of mission this is, and try to show the content of each part of mission in one page, the way we are doing it is confusing".

- **The micro-lesson** (lib/remotion/microTrainingCut.mjs, scene 3): TWO lessons, a screen each, as the product pages a Media mission (SectionParts `LessonMission` paged, no
  page of lessons: `page` 1 then 2): the video ("Fire Drill") first, its play pressed at "video" and seen playing; at "text" the cursor swipes up from the screen's middle and the
  text's screen comes ("How To Use It", an audio lesson that shows its words), its words outlined; at "or audio" the play under those same words is pressed and the lesson is
  heard in the pause at the end of his line. The text lesson "Where It Is" is gone. **The narrator's line now says them in that order** (the user's own instruction):
  "Long chapters are divided into micro-lessons, and assigned as video, [pause 1.5] text, or audio [pause 5]" (it was "text, audio, or video"); voice made, its two pauses
  measured. `B.play`, `B.page2`, `B.textOn`, `B.hear`; `VIDEO_SEEN` 1.0.
- **Every opened mission's header says its type**, not "Mission Details": Media, Checklist (Lista in Spanish), Audit, Test (`LessonMission`'s `m.heading`, trainingParts
  `Panel`'s `heading`, ReactiveStage `AuditPanel`'s `s.heading`, the checklist's `copy.details`; all additive, other films keep "Mission Details").
- **Nothing scrolls in an opened mission: its whole content is on one page**, made only as much smaller as it takes to fit its window (SectionParts `PanelScroll`'s `{fit: true}`;
  the test, the audit and the checklist; the checklist grows smaller as its training opens). My reading of "show the content of each part of mission in one page".
- **The order was already checklist, audit, test** (since the CEO's review the day before): unchanged.
- **The lesson times are two plain tags** (the user, 2026-12-01, of the card at the phone's right: "here just show how much time each mission took to the right, not this weird
  thing u made, just show 25 seconds, etc.."): at "Each lesson takes only a few seconds", at the phone's right, one tag a lesson, one under the other: "Fire Drill **27 seconds**",
  "How To Use It **23 seconds**" (blue, the seconds in yellow, `.rc-wm-secs`); the card with its logo, icons, timers, checks and total is gone (MicroTrainingCut.jsx `LessonTimes`).
- **No dashboard after "On this day, only these two lessons are assigned"** (the user, 2026-12-01, of the zoomed Timeline with the two cards in the panel at its right: "here fade
  out the board and make the missions in middle of screen and show next also without dashboard, so basically after On this day, only these two lessons are assigned we don't need
  dashboard anymore"): as "Each one will take less than one minute" begins the board fades out and the two cards glide out of the panel to the middle, side by side, their timers
  popping, their total under them; then, until the Knowledge Base, the cards alone in the middle, the words in the band under them: "over time", "Day 1" to "Day 4" a card
  each, the total counting, then "23 lessons a month · ≈ 3.8 hours a year"; repetition, Fire Safety "Week 1" to "Week 4", counted; the critical lesson, Emergency
  Procedures a card a week with "×2" as it comes back that week, "Critical · 9 times a month". The plan's `lineups` (`B.glide`, `B.pairOut`, `B.daysOut`, `B.weeksOut`), the
  film's `Lineup` and `LINE` (`.rc-wm-line*`); the mobile film too, in two columns. The camera keeps only its key on the 5th.
- **"Over time": more and more lessons, up to years** (the user, 2026-12-01: "show moooore missions like years, more and more"): after Day 1 to Day 4 (now done by "add up"), the
  cards keep coming, faster and faster (an ease-in, `WALL.speed`), a row a month (`WALL.cols`, his lessons in a month), the picture pulling back to keep them all in view, up
  to three years (`WALL.n`, 828) by his last word, "work"; under them the count, "September", "4 months", "1 year" ... "3 years · 828 lessons · 11.5 hours". The four day cards
  are the product's cards and stay where they were; the hundreds after them are a light copy of the card (`.rc-wm-mini`). lib/remotion/microTrainingCut.mjs `WALL`, `B.grow`,
  `B.growEnd`, the state's `wall`; MicroTrainingCut.jsx `Wall`, `WALL_GEO`, `CELL`. In the narrator's film the three years pour in over about 2.5 s.
- **"Each lesson takes only a few seconds, to minimize time away from work": the board first, then a time on each mission** (the user, 2026-12-01: "do not show how many seconds
  until this above show up and the missions in the board show up, like show board then show whatever, and please make a line between mission and the time it took, and show the
  time on all three with a white background rectange", then "no need for name"): Back is pressed as his words begin and his board is there; from "few seconds" on, one after
  the other, a white line is drawn out of each of its three missions to a white box at the phone's right that says only "25 seconds", "32 seconds", "18 seconds"
  (`WORK_TOOK`, `B.timeRows`; MicroTrainingCut.jsx `LessonTimes`, measured on the picture, `.rc-wm-took*`). The blue tags with the lessons' names, and the outlines of the three
  missions, are gone.
- **Held on the two missions, from "Each one will take less than one minute" to "Information is readily accessible in the Knowledge Base, while teams are working"** (the user,
  2026-12-01: "please fix on only those two missions, the other things disable them show no art"): the two cards of the 5th stay in the middle, their timers and their total under
  them, through all of those sentences, and nothing else is drawn there: no days, no wall of years, no weeks, no critical cards, no tablet or Knowledge Base, no cursor. They go as
  the title "Training Can Also Be Automated In Reaction To Events" comes. One switch, `HOLD_PAIR` in lib/remotion/microTrainingCut.mjs (true): false gives all of it back,
  written as it was. Read inclusively: the Knowledge Base's own line is held on the two missions too.

### Training Innovation: the glitch pass on frames (the user, 2026-12-01: "there is a lot of glitches, take screenshots from frames and fix all issues, like the image attached"; LOOKED AT as stills, before and after, horizontal every second and every change of screen, vertical at the moments changed; NOT played in motion, NOT rendered, nothing heard)

The first time this film was looked at. The stills are in `exports/mt-frames/` (git-ignored): `before/` and `after/`, each with `all/` (a frame a second, contact sheets
`sheet-NN.jpg`, each tile's second on it) and `transitions/`; `after/mobile*/` is the vertical film. Made with `node exports/mt-frames/shots.mjs` (the site running; times are
REAL seconds; `--mobile`, `--board`, `--layout`, `--eval <file.js>`), which drives `/cut-stage` as scripts/capture-cuts.mjs does; components/remotion/CutStage.jsx takes a
fifth argument, `size`, to draw a portrait composition.

- **An opened mission fills its box** (the user's picture: the checklist a narrow column of small type in the middle of its white box, crosses on the white at its left, at
  its right and under it, arrows outwards; the audit and the test were the same). `PanelScroll`'s `{fit: true}` (components/remotion/SectionParts.jsx; this film alone uses
  it) scaled the page as one piece about its middle, and its height counted the 280 px the product leaves under a page to scroll in. Now the page is LAID OUT `1 / f` times
  as wide as its window and drawn `f` times its size, so it is as wide as the mission's header at any `f`; `f` is the biggest at which it is no taller than the window
  (searched each frame: a picture grows with the page's width, a line of words does not), at most `scroll.max` (1.15: a short page is drawn a little bigger to reach the
  bottom); the scroll room is taken off. Still one page, still nothing scrolls. The checklist is about 0.87 of its natural size, the audit 0.9, the test 1.07.
- **The checklist keeps the audit's size of type: its steps done FOLD AWAY as its training opens** (the user, the same day, of the first fix, which kept the whole
  checklist on the page by drawing it 0.57 of its size once the video was open, small type in wide thin rows, with a picture of the audit beside it: "this is how mission
  should be not what you did in checklist"). As the video opens under step 4 the three answered steps slide up under the instructions and are gone (`fold` of the plan's
  checklist, `prog(t, B.vidOpen, M)`; components/sections/LearningStage.jsx `Work`'s `s.fold`, `.sec-le-done`, additive: none given, the same markup as before), so the
  page is 0.85 to 0.9 of its natural size from its opening to the passed quiz (`scroll.max` 0.9). **RULE: an opened mission is drawn at about the audit's size, as wide
  as its box; when more must be on its page, what is already done makes room, the page is never made small to hold it all.** The fold is a measured height, not a grid
  row of a fraction (that leaves a gap: the fraction is applied twice). The Spanish copy of the checklist is mounted, unseen, from the moment the video opens, so its
  own video is loaded before the page turns Spanish (it was a black picture for its first frames).
- **The clicked card grows into the mission's own summary** (83.7, 120.7, 129.7 s: the box opened on whatever lay where the card was, a step's question and half an answer,
  the card fading over it). `Swap`'s `anchor` (components/remotion/MicroTrainingCut.jsx): the mission is drawn lower by as much as its summary is over the card and comes up
  to its place as the box opens. Opt-in: Certification Tracking, Workflow Automation and Auditing Effectively use the same `Swap` without it and were not looked at.
- **The test's arrows are drawn** (133 to 136 s: the two lessons popped with no arrow from their answers). `Links` looked for the phone, gone since missions open outside
  it; it now measures the mission's own box, `.rc-wm-full`.
- **One screen at a time** (14.9, 34.0, 135.9 s: the week and his phone, his phone and the Timeline, the test and the Reports page were cross-faded where they stand, both on
  the picture for 0.4 s). What goes now goes in the 0.4 s before the next comes (lib/remotion/microTrainingCut.mjs `weekOp`, `phoneOp` and its `cam`, `testOp`); the
  film's length is the same.
- **The "took" lines grow out of their missions, and no speck in the corner** (30 to 32 s: a white quarter dot at the picture's top left, three times). `LessonTimes` placed
  a line only once its white box existed, 0.3 s after the line began.
- **Smaller**: the text lesson's outline has its own room (pad 9; at 4 it lay on the first letters); the panel of the day's cards is solid (`.rc-wm-stack`: the page's
  "Export" was read through its title) and has no empty room under its cards.
- **The vertical film**: the report's column menu was cut by the picture's left edge (`ReportMenu`, components/remotion/MicroTrainingReport.jsx: drawn 1.7 times its size
  about its top right corner, it was put `MENU_W * (big - 1)` too far left; it is also kept right of `min`); the Reports page's desktop frame was a blank white screen for
  0.4 s before its page (it fades in whole now).
- **Looked at and left**: the scene held on two cards from 50 to 75 s is `HOLD_PAIR`, the user's own; the white round a lesson's video or text inside the phone is the
  product's lesson screen, the two dots at its right its page dots; an opened Media mission and Back still cross-fade inside the phone.
- **Traps when capturing**: a viewport exactly 1600 wide hides the film's right 15 px under the page's scrollbar; the round black "N" at a vertical frame's bottom left is
  Next's dev badge.

### Training Innovation's Variation 6, look `remotion-narrator-swipe`: the quiz swiped up (the user, 2026-12-01, of the checklist with its training video open: "add a variation here where we play video and then instead of flipping, we swipe up to a quiz that takes the whole mission size with video on top of it and then close it to be back to mission checklist"; LOOKED AT as stills, horizontal 93 to 116 s every half second and vertical at nine moments; NOT played in motion or rendered; it plays, Variation 3 untouched)

The narrator's film, the same words, voice, narrator's lines and length (198.3 s): the layout 'narrator-swipe' (`SWIPE_LAYOUT`, lib/remotion/microTrainingCut.mjs), a narrator's
film by its name (`narratorLike`). Only the checklist's quiz is told another way:

- The training's video opens under step 4 and plays, the checklist is translated and put back in English, as in Variation 3.
- **At the quiz's words the cursor swipes up from the mission's middle and the lesson's own screen comes up over the whole mission** (0.76 s, from its bottom edge): the
  mission's shell with the lesson's name and a back arrow in its header, **the video across its top** with its bar and its subtitle, **the quiz under it** down to Submit at
  the screen's bottom, at the lesson's natural size of type. No card turns over (`TURN` 0).
- The quiz is answered and failed there ("The lesson will repeat until you pass."); "keeps the lesson open": the video on top plays again, outlined; the wrong answer is put
  right, Submit, "Passed. The training is complete."
- **Then the cursor presses the back arrow and the screen goes down: the checklist again**, whole, its three answered steps back, the video folded, the training's tile saying
  "Training · Completed" (`TILE_DONE`; under the screen the checklist was put back as soon as it was covered: `back`).

Where: the plan's `sheet` / `Q` / `B.close` and the checklist state's `sheet` {up, closing, done}; components/sections/LearningStage.jsx `WorkLesson` (exported, new: the
screen; `.sec-le-lesson` in learning-efficiency.css; its targets `lesson-close`, `lesson-player`, `lesson-quiz`, `lesson-quiz-<i>-<o>`, `lesson-quiz-note`,
`lesson-quiz-submit`, in the layer 'lesson'); components/remotion/MicroTrainingCut.jsx `Work` (`.rc-wm-sheet`: moved and cut to the mission's box by the clock; z 12, over the
checklist's own panel, which is z 9 in the same box; mounted unseen from the video's opening so its video is loaded). Registered as the key-words variation is:
lib/remotion/cuts.mjs (`layouts['narrator-swipe']`), lib/remotion/cutTitles.mjs (`VOICED_BOARDS`), lib/storyboardVariations.mjs (`LOOKS`), the videos project
(`MT-Cut-Narrator-Swipe`, `npm run render:mt-cut-narrator-swipe`). The vertical film is laid out by the same component and was looked at with
`shots.mjs --mobile --layout narrator-swipe`; the look "Mobile (vertical)" still plays the layout 'narrator', with the card that turns over. Frames:
`exports/mt-frames/swipe/`.

**The same evening, the user's second word on Variation 6** (with a picture of the lesson's screen: "show this video when clicked on video, and translation here not in
checklist in the swipe up variation!"; looked at as stills, horizontal 92.5 to 116 s every half second and vertical at nine moments; NOT played in motion). What the list
above says of the video playing in the checklist and of the swipe bringing the whole screen is replaced by this:

- **The lesson's screen comes up AT THE CLICK on the training's play** in the checklist (`up` from `B.vidOpen`), its video across the top, playing, outlined; under it the
  lesson's three points in a card ("1/2 Video"), the one being said lit.
- **The checklist under it never changes**: no video opens in it, nothing folds, it is never translated (`back` is true all through; its `es` is 0).
- **The translation is in the lesson's screen**: ES in ITS header is pressed (`lesson-translate`), the lesson turns Spanish at once (its name, its subtitle, its points: `lang`),
  the subtitle outlined (`lesson-subs`); EN again before the quiz.
- **The swipe up brings the QUIZ under the video**, in the points' place (`quiz` 0 to 1: the points go up and out, the quiz comes up from the screen's bottom); the video stays
  on top. Failed, the video plays again; put right, passed; the back arrow closes the screen: the checklist, its tile saying "Training · Completed".

`WorkLesson` takes `quizUp`, `lang`, `translating` (`.sec-le-lesson-lower`, `.sec-le-lesson-points`); the plan's `Q` has `translate` and `subsEs`; the screen is mounted
unseen from the moment the checklist is open, so its video is loaded before the click.

### Training Innovation, later on 2026-12-01: the quiz is a page of its own, no mission card at the top of an opened mission, the CEO's art for "over time" and repetition (looked at as stills, horizontal and vertical; NOT played in motion or rendered)

**1. "Flip into the quiz" is a PAGE** (the user: "do as the ceo said in swipe checklist quiz after video, try to match his notes", then "when he said flip into the quiz, he
means go to a page of having just the quiz (same mission) and then go back to lesson"). In Variation 6 the lesson's screen has two pages, one shown (LearningStage
`WorkLesson`'s `s.page` 0 to 1, `.sec-le-lesson-page`): the LESSON (its video across the top, its three points under it) and THE QUIZ ALONE, its three statements sharing the
page, Submit at its bottom. At the end of the video the cursor swipes up and the quiz's page comes; failed, the mission goes back to the lesson's page by itself and the video
plays again, outlined; a swipe up to the quiz again; put right, passed; the back arrow closes the screen. The plan uses the turning card's own beats (`B.flip1`, `B.flipBack`,
`B.replay`, `B.flip2`, `TURN` = `FLIP` again): only what moves is different. What the notes above say of the quiz coming up UNDER the video is replaced by this.
**RULE: when the CEO says a lesson "flips" into its quiz, he means another page of the same mission, and back; not a card turning over.** Variation 3 still turns the card.

**2. An opened mission has NO CARD OF ITS OWN AT ITS TOP** (the user, a red cross on the checklist's summary, beside an older frame whose page began at step 4: "u see how
missions shows up with no mission at the top, do it for all of them"). The checklist, the audit and the test, in every variation of this film: the summary (type, points,
timers, name, place, who, date) is not drawn (`Swap`'s `plain`, `.rc-wm-full.is-plain .iq2-m-summary`); the header says the type and is what the plan outlines once the
mission is open (`P.openKind`: the header's title); the clicked card grows into the header (`anchor` on `.iq2-m-head`). The pages fill their box up to 1.3 of their natural
size (`scroll.max`): the checklist about 1.03, the audit 1.09, the test 1.3. The other website films' missions (Certification, Workflow, Auditing) keep their summary:
`plain` is opt-in.

**3. The CEO's art for "over time" and repetition is ON** (the user, told what he had said: "turn on the ceo art for over time and repetition"). `HOLD_PAIR` is replaced by
`HELD` = {wall, critical, knowledge}, what is still held:
- "But over time, this can add up ...": the two cards go as the first day comes; his first four days, a card each across the picture, "Day 1" to "Day 4" over them, each
  lesson's time on its timer, "Total time" counting up to 00:03:10 under them (his words: "use the chips, use the times, day one day two day three day four, how it
  accumulates"). The wall of years, the user's own of the same day, stays off (`HELD.wall`).
- "Repetition can be essential ...": the days go as the first card comes; Fire Safety four times, "Month 1" to "Month 4", counted under them, "1 time" to "4 times" (his
  words: "one two three four ... month one month two month three month four, so create this way to express repetition"; it was "Week 1" to "Week 4").
- The critical lessons' line and the Knowledge Base's line (he said nothing of how they look): the four cards of the repetition stay through both, to the title "Training Can
  Also Be Automated ...". Their own art (`HELD.critical`, `HELD.knowledge`) is written and off.
- Seen and fixed on the frames: a second of empty picture between two sets of cards (a set now stays until the 0.4 s before the next one's first card); the cards were 0.86
  of their size, small on the picture (now 1, four across).

Frames: `exports/mt-frames/ceo-art/` (47 to 76 s every half second, and the vertical film), `exports/mt-frames/swipe/` (83 to 135 s every half second, and the vertical
film). The transcript of the CEO's recording: `exports/ceo-2026-11-30/transcript.txt`; his words on these scenes are at the end of docs/meetings/2026-11-30-ceo-review.md.

**Variation 6's lesson screen is THE PRODUCT'S OWN MEDIA MISSION** (the user, 2026-12-01, of the screen I had drawn for it, a video across the top, a list of points, a quiz
of True / False boxes spread over a page: "this doesn't look like real UI, do not space it this way, put video in middle like real UI, go and find media mission with video
and how we swipe up to a lesson, do not change UI please!"; looked at as stills, horizontal and vertical, NOT played in motion). Everything said above of `WorkLesson`, its
points, its quiz page and "Training · Completed" is gone: that component and its CSS are deleted.

- The screen is `LessonMission` (components/remotion/SectionParts.jsx, `.rc-lsn-*`, drawn from the user's own pictures of the software), the same one this film's
  micro-lesson uses in his phone: header "Media" with its back arrow, ES and its round button; **"1/2 Lifting Safely", the video in the MIDDLE of its screen**, its play bar
  at the bottom, its page dots; a swipe up to **"2/2 Quiz"**, the product's quiz: "1. Please select ALL of the correct statements.", its three statements ticked, the red
  "The lesson will repeat until you pass." when failed, **"Submit & Close"**.
- It comes and goes as the micro-lesson does (its own fade, `m.op`, 0.4 s). ES turns the lesson's NAME Spanish ("Levantar con seguridad"), outlined: the product's video
  screen has no subtitle to translate, and none was added.
- Failed, it goes back to the video's screen, which plays again; a swipe up; the wrong statement is unticked; **Submit & Close closes the mission by itself**: the checklist
  is there again, unchanged (no back arrow is pressed, the tile says what it always said).
- It is laid out for a phone's screen (383 px wide under a 54 px status bar); in the mission's box, a phone's whole size, it is drawn 1.047 times bigger for a phone 836 px
  tall (`LSN_FULL`; `LessonMission`'s new `m.devH`, additive: its screens are that much taller and the strip moves by their own height).
- The plan: `SHEET` (its words), the state's `sheet.mission` (the `LessonMission` object), `Q` (its targets: `lesson-lift`, `lesson-liftq-s<i>`, `-note`, `-submit`,
  `translate`), `B.close` = `B.passed`.

**RULE: a screen of the product in a film is drawn with the component that already draws the product's screen (find it first: `LessonMission` for a Media mission's lessons
and quiz, `PhoneShell`, `MissionChip`, the sections' panels); never lay out a new screen, never space or restyle one.**

**The Knowledge Base is shown at its sentence** (the user, 2026-12-01, with the words "Information is readily accessible in the Knowledge Base, while teams are working":
"show knowledge base"; looked at as stills, horizontal 68 to 76.5 s and vertical, NOT played in motion): `HELD.knowledge` is false. The repetition's four cards go in the
0.4 s before the team's tablet comes (one screen at a time); the tablet's board with its timers running; the cursor presses Menu, the menu opens over the dimmed board;
it presses Knowledge Base, which comes in over the board's right side with its lessons (Learning Efficiency's tablet and Improved Quality's `KnowledgeBase`, as they are);
it goes as the title "Training Can Also Be Automated In Reaction To Events" comes. Still held: the wall of years and the critical lessons' own cards (`HELD.wall`,
`HELD.critical`): through the critical lessons' line the repetition's cards stay. Frames: `exports/mt-frames/kb/`.

**The critical lessons have their art too** (the user, 2026-12-01: "show art for critical lessons too"; looked at as stills, horizontal 62 to 70 s and vertical, NOT played
in motion): `HELD.critical` is false. The repetition's four cards go in the 0.4 s before the first one comes; Emergency Procedures, the critical lesson, a card a week across
the picture, "Week 1" to "Week 5", a yellow "x2" on a card's corner as it comes back that week, "Critical · n times a month" counting up to 9 under them; they go in the 0.4 s
before the tablet comes. Seen and fixed: the "x2" lay on the card's timer (it stands off the corner now); the cards were 0.7 of their size (0.8, five across). Only the wall
of years is still held (`HELD.wall`). Frames: `exports/mt-frames/critical/`.

**The wall of lessons is on, as a GRID ON A BLUE BOARD, up to one year** (the user, 2026-12-01: "show the wall of years too", "the ceo said show a thick blue line between
missions like a grid to show multiple missions that are accumulated in a year it's hours of training"; looked at as stills, horizontal 52 to 60 s and vertical, NOT played in
motion): `HELD.wall` is false, nothing is held any more. After "Day 1" to "Day 4" the cards keep coming, faster and faster, a row a month, the picture pulling back; they
stand on a board of the site's blue that shows between them as THICK LINES (`Wall`'s `.rc-wm-wall-board`; the room between two cards goes from the days' row's 40 px to
`WALL_LINE` 72 as the first month fills), a grid of missions; the count under it: "September", "2 months" ... "1 year · 276 lessons · 3.8 hours of training". ONE year
(`WALL.years` 1: his "in a year it's hours of training"; it was three, the user's own of the same day). It stays until the 0.4 s before the repetition's first card. Seen
and fixed: the first four cards jumped in size as the wall took over from the days' row (`WALL_GEO.desk.k` 1, `line0` 40: the row's own); the days' total and the wall's
count were written over each other for 0.2 s. In the vertical film the days are two by two and the wall takes over as one row: they do not line up there. Frames:
`exports/mt-frames/wall/`.

**Lines, not a board** (the user, of the blue board above: "no he said a thick line not a background"; looked at as stills, NOT played): the board is gone. `Wall` draws a
thick blue LINE down the middle of the room between two columns and across between two rows (`.rc-wm-wall-line`, round ends), the dark showing at both its sides: a grid
of lines with the missions in its cells. The room between two cards grows to `WALL_LINE` 90 and the line takes `WALL_THICK` 0.56 of it. What is said above of
`.rc-wm-wall-board` and of 72 is replaced by this.

**The drawn week: the four tasks in the last place go as the micro training comes** (the user, 2026-12-01, a red cross on Supplier Call, Budget Review, Payroll and Client
Visit on the frame of the small lessons: "remove these here"; looked at as stills, horizontal 9 to 14.7 s and vertical, NOT played in motion). They still drop into
Training's place as it is pushed from day to day (that is what pushes it); at `B.split`, as the fallen block turns yellow again and breaks into the small lessons, they
fade out (`out` of a task of the last place) and the four days close up over that place (`week.shrink`, `WeekArt`'s `bottom`), so each day ends on its third task with
its "Micro training · 2 min" in it. Not changed: the CEO's own words were "keep this empty, have training on Monday, move it, move it, move it"; the tasks that take its
place are this film's. Seen in the vertical film and left: task names cut with "..." in its narrower days. Frames: `exports/mt-frames/week/`.

**The drawn week, the user's next word the same evening** ("when training go from one to another it shouldn't leave a mission behind. also make the microtraining last and
make all of them missions same size, and only keep microtraining half size"; looked at as stills, horizontal 4.5 to 14.6 s and vertical, NOT played in motion). It replaces
what is said just above of the four tasks fading:
- **Training leaves nothing behind**: no task drops into the place it leaves (Supplier Call, Budget Review, Payroll and Client Visit are out of the film). That last place
  stays empty behind it as it is pushed from Monday to Thursday, then falls out: the CEO's "keep this empty ... move it, move it, move it".
- **Every task is the same size**: none shrinks to make room for a small lesson any more.
- **The micro training is LAST in each day and HALF a task's height**: a small yellow task in the last place, its name over "2 min", its check at its right; the days
  close up to end right under it (`week.shrink`, `WeekArt`'s `small`).

### Training Innovation's Variation 7, look `remotion-narrator-motion`: the motion look (the user, 2026-12-01: "make me a variation in training innovation where the video closely match the motion, the morphing the beauty of https://www.youtube.com/watch?v=M8tXsQ34f30 while keeping our elements but in a way we convey the message in a better way"; LOOKED AT as stills, a frame every two seconds and every flip and entrance up close; NOT played in motion, NOT rendered, the page itself not opened; `npm run build` not run, the dev server was on; it plays, Variations 3 and 6 untouched)

**The reference** is a product explainer (StoreTrack, by Zelios, 73 s). It was looked at in the built-in browser as contact sheets, a frame a second and each transition at 0.2 to 0.5 s.
What it does: flat backdrops, a pale one and a saturated blue, that flip between beats (a circle growing out of the logo or a button); giant rounded outlines drifting behind;
one short sentence at a time, its words coming one by one, the part that matters bold in the brand's color; the product as rounded cards and windows that spring in, tilt in
space, are pushed into; a modal growing out of the button pressed; a logo that pops for the last words.

**It is a LOOK, not another film.** The layout `'narrator-motion'` (`MOTION_LAYOUT`, lib/remotion/microTrainingCut.mjs) is the narrator's film as the board played it that day,
Variation 6's telling (the lesson's own screen with its quiz page): the same plan, words, voice and seconds (198.3 s with the saved words), every piece of the product where
it was. What is new is round the pieces, and it is shared: **lib/remotion/motionCore.mjs** (the numbers, the curves, the helpers; its header says what was taken from the
reference), **components/remotion/MotionLook.jsx + .css** (`.rc-mo-*`), and `MotionFrame` in components/remotion/CutParts.jsx, which `CutFrame` draws for any cut that says
`look.motion`.

| What | How | Where |
| --- | --- | --- |
| Backdrops | flat pale `#eef2fb` or the brand's blue `#1271b7`; a flip is the new color growing as a circle out of a point in 0.8 s, under the art | `look.motion.tones` [{at, tone, x, y}], `irisOf`, `MotionBackdrop` |
| Outlines behind | a giant octagon (the avatars' frame) and a rounded bar, a little lighter than the backdrop, swaying and turning slowly; a new set at each flip | `DECO`, `Tone` |
| The band's room | the backdrop drawn again over the art from y 744 down, only under the web pages, the lessons' cards and the tablet; a soft shadow under an edge-to-edge page | `look.motion.shadeAt`, `pageAt`, `.rc-mo-shade`, `.rc-mo-edge` |
| Opening title | there from the first frame, dim; each word lights up and lifts as the narrator says it; the words that matter bold blue | `MotionTitle`, `look.motion.em.title` |
| Titles in the middle | typed word by word with the voice, each rising with a spring; the closing one under the logo, which pops first | `MotionClosing`, `look.motion.logo` |
| A sentence's words | its key words, one by one with a spring; **what is between two `*` is bold** (blue on the pale, white on the blue) | `MOTION_WORDS`, `emLines`, `MotionKey` |
| Screens coming in | the week, his phone and the missions' phones rise (a little turned); the Timeline, the tablet, the Reports page are tilted in space and settle flat; what goes shrinks a little as it fades | `look.motion.enters` / `exits`, `enterOf`, `exitOf`, `layerMotion`, `Layer`'s `move` |
| Tone on the stage | `.is-on-pale` / `.is-on-blue`: what is written straight on the backdrop takes its colors from it; the cards' label plates are white on the blue | MotionLook.css |

**The flips of this film** (`motionLook()` in the plan): pale for the title and the drawn week; blue as his phone comes (out of the week's middle); pale for the Timeline (out
of his phone); blue as the two lessons leave the dashboard for the middle; pale for the tablet; blue for "Training Can Also Be Automated In Reaction To Events"; pale for the
checklist, the audit and the test (their purple arrows are read on the pale); blue for the reports' band; pale for the closing title and the logo.

**The words on the screen are mine** (`MOTION_WORDS`: out of the script's own words, Title Case, the part that matters between stars: "Make It *Brief And Effective*"); what the
narrator says is the user's script, untouched. They are retyped as key words are (the small box over the script, a double-click, `'<id>:key'`), **the stars typed with them**.
The voice has captions (the CC button), as the key-words telling's.

**Not done on purpose:** no camera push-in on the art (the films' arrows and tags are measured on the picture and drawn inside the art: a scale round them would put them a
few px off), no window with margins round the dashboards (the CEO's rule: big boards edge to edge), no vertical film (the look "Mobile (vertical)" still plays the layout
'narrator').

**What the frames showed and what was fixed:** the title's regular words were white on the pale (CutParts.css is loaded after MotionLook.css: its `.rc-title` won; two classes
now); a page tilted in space was flat before the film had faded it in (the first spring was there at a quarter of its time: `soft` is slower, the tilt bigger); the band's
cover lay over the bottom of his phone for half a second and its shadow drew a line across the picture under the week and the cards (the look's own `shadeAt`, the shadow
only while a page is on); the blue label plates over the cards were lost on the blue (white plates there).

**Another film in this look:** a layout named `'narrator-...'` in its plan and in lib/remotion/cuts.mjs, `look: {keywords: true, captions: true, motion: {tones, enters, exits,
em, logo, shadeAt, pageAt}}`, key words with stars, `move={layerMotion(cut.look?.motion, id, t)}` on its layers, a look in lib/storyboardVariations.mjs, the layout in
`VOICED_BOARDS`, a composition in the videos project. Then look at its frames: pieces written in white straight on the backdrop need the pale's ink (`.is-on-pale`).

Frames: `node exports/mt-frames/shots.mjs --out exports/mt-frames/motion/all --layout narrator-motion --range 0,200,2 --sheet 3x3` (`exports/mt-frames/motion/`). Renders, in
D:\Documents\Saas\videos: `npm run render:mt-cut-narrator-motion`, `render:mt-cut-narrator-motion-captions`.

### Training Innovation's Variation 7, the second round: told the reference's way, not the film on new backdrops (the user, 2026-12-01, of the first version: "u changed the backgroudn I want this variation to be different totally like the video I sent"; LOOKED AT as stills: the opening every 0.2 to 0.8 s, the windows, the wall, the zooms and every scene of the checklist, the audit and the test; NOT played in motion, NOT rendered, the page not opened, `npm run build` not run; Variation 6 and the vertical film shot again: unchanged)

The first version kept every scene and changed what was round it. This one changes the scenes wherever the film is not the product at work, and gives the whole film a camera.
What follows REPLACES, for this variation, what the section above says of the backdrops' flips, the band's cover and the entrances of the pages.

- **A CAMERA on the film's whole stage** (lib/remotion/motionCore.mjs `camAt`, `about`, `WINDOW`, `WINDOW_LOW`, `camTransform`; `MotionFrame` in components/remotion/CutParts.jsx). The
  frame is three layers: the backdrop, **the stage (art, outlines, cursor), moved as one**, and the words. Every film measures itself against `.rc-stage`, as with the mobile
  film's camera, so arrows, tags and outlines stay right under it (seen: the audit's and the test's arrows at z 1.035). A cut gives keys, `look.motion.cams` [{at, pose, dur,
  ease}]; each key starts from where the camera IS, so there is never a jump. In this film: a slow steady push through every scene; INTO the blue pill; in on the Knowledge
  Base; in on the report's dates, its Group by menu, its search menu.
- **An edge-to-edge page is a WINDOW** (`look.motion.pageAt`; `.rc-mo-window`: a bar with three dots and an address box, round corners, a deep shadow, in the stage's own px).
  The Timeline and the Reports page rise from under the picture, tilted in space, settle as a window on the blue (`WINDOW`, z 0.8), then are **pushed in to the picture's
  edges a second before their first outline** (`pushIn` in the plan): the CEO's "big boards edge to edge" holds from there on. The art and the outlines are cut where the page
  ends (y 744), which is what the band's shade did; there is no shade in this look.
- **The words under a page the camera has gone into are on a white plate** over the page (`--mo-plate`, `.rc-mo-plate`): the band's room is out of the picture then.
- **THE PILE** takes the place of the drawn week for "But due to time constraints, training is either postponed, or totally ignored" (components/remotion/MicroTrainingMotion.jsx
  `MotionPile`, `.rc-wmm-*`): the yellow "Training · 1 Hour" pill alone; the day's work pops round it as pills at every angle; at "postponed" a pill lands where Training is
  and knocks it away, three times ("No Time Today", "Maybe Next Week", "After The Rush"); at "ignored" it grays, is struck through and falls. Then **the camera goes into the
  blue pill until it is the picture: that pill IS the next backdrop** (the tone flips under it, the same blue).
- **THE LOGO AND ITS LESSONS** for "Taskmaverick innovation allows for brief and effective training" (`MotionOrbit`): the logo pops on the blue, gives way to a white disc with
  the product's mark, two rings, and the micro-lessons pop on the rings and turn round it (Video, Text, Audio; 1 min, 45 sec, 30 sec); at "effective" each gets its green check.
  They go into the middle as his phone rises.
- **The opening title is typed**, each word rising as the narrator says it (it was there from the first frame, dim).
- **"→ Video", "→ Text", "→ Audio"** beside his phone, each in the place of the one before as its lesson is shown (`look.motion.steps`, `MotionKey`'s parts).
- **The wall of lessons is tilted in space** once it has a few rows, flat again for its last rows and its count (`Wall`'s `tilt`, additive: 0 in every other telling).
- Tones now: pale (title, pile), blue from the pill on (logo, phone, the Timeline's window, the lessons' cards), pale (tablet), blue (the title in the middle), pale (checklist,
  audit, test), blue (the Reports' window), pale (closing).

**What is still the film's own art:** his phone and its lesson, the checklist, the audit and the test, the report's levels: the product at work, with the words beside it and
the camera's slow push. A tall phone or panel is not zoomed into (its play bar and its last row are at its bottom edge).

**What the frames showed and what was fixed:** the logo stood alone for over two seconds (the disc waited for "brief": it comes a second after his first word); the small logo
sat under a lesson of the outer ring (it gives way to the disc where it stands); the falling Training pill crossed the words (it falls a short way and is gone); a white plate
showed under the window while it rose (the plate only once the camera is in); the day's outline ran down across the words' room (the outlines are cut with the page); the
wall tilted from its first row was a thin strip across the picture (tilted from its second row on); the tablet's top was cut by the zoom on the Knowledge Base.

Frames: `exports/mt-frames/motion2/` (`open`, `mid`, `late`, `mis`; `v6-check`, `v6-mobile`: the other tellings, unchanged). The videos project has `public/logo-light.svg`.

### Training Innovation: the lesson is video, text, quiz in every variation, and the motion look's year of lessons (the user, 2026-12-01; LOOKED AT as stills: the narrator's variation 92 to 115 s, the motion variation and the vertical film at the same moments, the year every 0.3 s; NOT played in motion, NOT rendered, the page not opened, `npm run build` not run)

**1 · The checklist's training, in EVERY variation** ("for all variations change this: the training/lesson media mission should have a text (with audio play button) to show
translation, so we have video, text and then quiz, and same style as swipe up variation for all", with a picture of the checklist's tile and one of Variation 6's lesson
screen). In lib/remotion/microTrainingCut.mjs `sheet` is now true whatever the layout: the training opened in place under step 4, with its video turning over into its quiz,
is in no telling any more (its code is still there, not reached). The lesson is the product's Media mission (`LessonMission`, nothing of it changed), THREE screens:

| Screen | What | When |
| --- | --- | --- |
| 1/3 Lifting Safely | the video, in the middle of its screen, playing | the press on the training's play, at "refresh" |
| 2/3 How To Lift | THE TEXT (the three things the video shows), its audio's play bar under it (`SHEET.text`, a lesson of kind 'audio': not played) | a swipe up from the screen's middle as "Any training can be instantly translated" comes |
| ... in Spanish | ES pressed at "press": "Cómo levantar", "SPANISH" over the text, the text outlined, the cursor on it | `B.es`, `Q.subsEs` |
| 3/3 Quiz | EN pressed, a swipe up; three statements, "Submit & Close" | "To complete a training ..." |
| failed | the note; the lesson is back at its FIRST screen by itself, the video playing again | "keeps the lesson open" |
| again | two swipes, through the text, to the quiz (`B.flip2a`, `B.flip2`: the second sets off once the first is done) | "until the correct answers are given" |
| passed | the wrong statement unticked, Submit & Close: the screen goes down, the checklist again | "the quiz is passed" |

The tile under step 4 says "Training · Video, Text, Quiz" (with "· 0:45" it ran onto a second line). Same words, voice and length (198.3 s with the narrator); no voice to
make. Variations 3 and 6 are now the same film (Variation 6's telling is everyone's).

**2 · The motion look's "over time": THE YEAR** (of the wall in Variation 7, 276 cards too small to read under a small count, the next sentence's words already under it:
"change this to a better motion design"). Variation 7 only: components/remotion/MicroTrainingMotion.jsx `MotionYear` (`.rc-wmm-year*`), from the plan's state `year`; in that
look there is no row of days and no wall (`wall` null, the lineup 'days' left out); every other telling keeps both. One scene for the whole sentence:
- a board of the year, **a lane a month**, seen close and flat at first: his first four days' lessons drop into the first lane, at their own size, "Day 1" to "Day 4" at
  their left;
- then the lessons keep coming, faster and faster, lane after lane, while **the board tilts back in space and the camera pulls away** until the whole year is in the
  picture (it runs off the right edge; it fades out before the count at its left and before the words under it: two masks);
- at its left, on the clean backdrop, **the count**: what is being filled ("Day 3", "Month 5", "1 Year" in yellow at the end), the lessons in very big figures, the time they
  took ("3 min", "3.8 hours of training"), twelve bars filling; a small bump when the year is full;
- it goes as the repetition's words come (`rep.at`), so "Repetition Makes It Stick" is never under it.
The tilt that the second round had put on the wall itself is gone (`Wall` is as it was).

Frames: `exports/mt-frames/motion3/year/`, `exports/mt-frames/lesson3/` (`narrator`, `motion`, `mobile`).

### Training Innovation has a narrator of its own: Jessa (the user, 2026-12-01: "find a better voice over sound of a girl that sound more attractive and us english, happy toned", then, having listened to six samples, "jessa"; both tellings' voices made, 33 lines each; checked as data and a few stills at the new timing; NOT listened to, NOT played in motion, NOT rendered)

The films' voice is ElevenLabs' "Mike Mercer" (`VOICE_ID`, lib/remotion/efficiencyVoice.mjs), which the user had asked never to change. This film alone now has another one,
at the user's word: **Jessa** ("Easygoing and Effortless", a young American woman; `yj30vwTGJxSHezdAGsv9`), with settings a little more expressive than the films'
(stability 0.4, similarity 0.75, style 0.35, speaker boost: the settings her sample was made with, so the film sounds as the sample did).

- **`FILM_VOICES`** (lib/remotion/efficiencyVoice.mjs): `{<a cut's voice key>: {id, name, model, settings}}`; `voiceFor(key)` is the voice that says a cut, its own or the
  films'. Training Innovation: `'MT-Cut'` and `'MT-Cut-Narrator'` (told without and with the narrator: every variation of it, the vertical film and the landing page too).
- **A line's audio counts as made only for the voice that says it** (`voiceHash(text, key)`): the maker (lib/remotion/cutVoiceMake.mjs), the film (`CutVoice`, `warmVoice`),
  the lengths the plan reads (lib/remotion/cutVoice.mjs), the script box and the Titles tab all pass the cut's voice key. With no key, or any other film's, the hash is what
  it always was: the 641 lines of the other films are untouched (checked).
- Made with `npm run gen:voice -- --video website-micro-training --layout narrator` and `--layout plain`. The film follows the voice: 203.3 s with the narrator (198.3 s
  before: she takes a little longer), each scene retimed by itself; the pauses of her lines were measured again (the lesson heard in the pause after "or audio").
- The lesson heard INSIDE the film (the audio lesson in his phone) is still ElevenLabs' "Sarah": another woman's voice than the narrator's.
- **How the voice was chosen** (to do it again for another film): list the account's voices (`GET /v1/voices`: name, labels), make one sample of the film's first lines
  with each candidate into `public/voice-samples/` (served by the running site, so the user clicks and listens), let the user pick, then delete the samples. Claude cannot
  hear them: the candidates were chosen by ElevenLabs' own descriptions. The public Voice Library has more, but a voice from it has to be added to the account first (ask).
- The deployed site has her voice once `public/tts/cuts/MT-Cut*/` and `lib/remotion/cutVoiceAudio.mjs` are committed.

**Since the same evening: JESSICA** (the user, having asked for the samples again: "use jessica instead"). `FILM_VOICES` says ElevenLabs' "Jessica - Playful, Bright, Warm"
(`cgSgspJ2msm6clMCkdW9`, a young American woman every account has), the same settings; Jessa is no film's voice. Both tellings made again (66 lines); 200.8 s with the
narrator. Her voice left a LONGER silence at the end of the line "... video, [pause 1.5] text, or audio [pause 5]" than was asked (7.5 s), and no pause of that line was
trusted, so the lesson heard in that pause would have been placed by the letters: `measurePauses` (lib/remotion/cutVoiceMake.mjs) now works out where the words are with a
line's last pause as long as its silence really is (a line that ends with a pause only). Measured again with no voice sent: the lesson is heard 23.6 to 26.3 s, inside that
silence (23.4 to 30.9 s), the next line at 32.1 s. Every other film's voice is untouched (641 lines checked); their pauses are measured the next time their voice is made.

### The sound's volume on a video's bar (the user, 2026-12-01, once Training Innovation had its new narrator: "add sound volume to change it"; files parse, NOT run in a browser, looked at or heard)

Every Remotion film's bar on the All videos and Website videos pages (components/StoryboardRemotionCut.jsx) has a SPEAKER button after its clock, the CC button's size
(components/StoryboardVolume.jsx, `.sb-pl-vol*` in components/Storyboard.css):
- a click mutes, and unmutes to the volume it had (at 0 %: back to 60 %);
- the pointer over it, or the keyboard in it, opens a vertical slider over the button, over the picture's bottom, with the percentage: drag or click it; arrows 5 %, Page Up /
  Page Down 20 %, Home 0 %, End 100 %;
- ONE VOLUME FOR EVERY VIDEO OF THE PAGE, kept between visits (localStorage `storyboard:volume`): changed on one video, it is heard on all of them at once;
- it is the Remotion Player's own volume (`setVolume`, `mute`: `usePlayerVolume`): every sound of the film (the narrator, the lesson heard in it), on the page only. A render or
  an MP4 export is not changed by it (the voice's loudness in a film is `VOICE_GAIN`, lib/remotion/efficiencyVoice.mjs, 1).
The bar's columns: Play 1, seek bar 2, clock 3, volume 4, captions 5, fullscreen 5 or 6 (`has-vol`). The landing page's films (components/LandingFilm.jsx) have no such control.

### A film's bar, the rewind after a voice, and the script as a Word document (the user, 2026-12-02; files parse, the pages answer 200, the .docx opened by Word itself, NOT run in a browser, clicked or looked at)

Three asks in one message, all on the All videos / Website videos pages (`components/StoryboardAllVideos.jsx`, a film's cell `components/StoryboardRemotionCut.jsx`).

**1. The bar** ("put all properties like volume caption whatever as expandable menu and the time make it also outside that place, since I need to make the timeline much more
precise, in order for me to go over every scene slowely").

- A Remotion film's bar is `sb-pl-bar is-lean`: Play, the seek bar, one button. The seek bar has all the room, about 1150 of the bar's 1600 world px (with the clock, the speaker,
  CC and fullscreen beside it, it had under 500). A stitched video keeps its old bar (`has-full`).
- **The menu** (`components/StoryboardVideoMenu.jsx`, `.sb-pl-menu*` in `components/Storyboard.css`): a click on the sliders button opens it over the button, over the picture's
  bottom right corner; the button again, a press elsewhere or Esc closes it (its Esc does not reach the page, which would let the video go). Rows: **Volume** (`VolumeRow` in
  `components/StoryboardVolume.jsx`: the speaker, a slider, the percentage; the page's one volume), **Speed** (0.25x, 0.5x, 1x, 1.5x, 2x: the Player's `playbackRate`; one for
  every video of the page, `useSpeed` / `setSpeed`, localStorage `storyboard:speed`; a badge on the button says it while it is not 1x), **Captions** (a switch, when
  `plan.look.captions`), **Fullscreen**. `VolumeControl` and `FullscreenButton` are still exported; no film's bar uses them.
- **The time** is the bar's child but stands under its right end (`.sb-pl-bar.is-lean > .sb-pl-clock`; over the bar in fullscreen), `m:ss.cc / m:ss.cc` (`fine`).
- **Going over a scene slowly:** the speed; **Shift while dragging** the seek bar: from where the video is when Shift is pressed, it moves a tenth of the pointer's way (`FINE`,
  `dragBar`); with the video selected (the cell passes `selected`), not while a text is typed or the Word window is open: `,` and `.` a frame back and on (Shift: ten), the left
  and right arrows a second (Shift: five). No ticks and no numbers on the bar (the user, 2026-10-29).

**2. After a voice is made** ("take the timeline a little bit before where I generated the audio so that we play and I hear the whole new generated audio").

- `voicing(id, state)` of the film (`'start'` when the request goes, `'done'`, `'failed'`): the script box (`StoryboardScriptBar`, its prop `voicing`; the line the box is on)
  and the Titles tab (`StoryboardTitlesPanel`, through the page's `videos` map, key `<board>@voiced`; the title that was retyped or added, and only if its voice was really
  made: `out.made`) call it.
- On `'done'` the video is held `VOICE_LEAD` (1 s) before the line's start (`backTo`: the earlier of its label's second and its voice's, `voiceLinesOf`). It does NOT start by
  itself: Play says the whole new line. The plan is made again a moment later with the new audio's length, so its seconds move: for `VOICE_AGAIN` (8 s) the video is put there
  again when the plan changes, unless it was played or moved by hand (`again`, `letGo`).
- While it is held there the script box stays on that line (in `paint`: the scene is the voiced line while the video is within 2.5 s before it), not on the scene before it.
- Should the page reload itself between the request and the answer, the line is in sessionStorage (`storyboard:voiced:<board>`, a minute) and the video opens before it
  instead of where it was.

**3. The script as a Word document** ("when I select a video, on the right side I can see a document ... a word document I can download and it will give me the whole script in
video, and if I click on it should show a window that looks exactly like word ... and if I right click a line I can have a preview from video on that specific line").

- **The model**, `lib/storyboardScriptDoc.mjs`: `scriptScenes(plan)` (the opening title, then each sentence in the order the film plays them: `{id, n, at, to, label, says}`;
  `at` / `to` in the film's real seconds; `says` is the narrator's line without its "[pause]" marks, or the words on the screen in a film told without him),
  `scriptDocOf({name, plan, variation})`, `paragraphsOf(doc)` (title, a gray line "Video script · <variation> · 31 lines · 4:33", then for each scene its time and label and
  what is said). The window and the file are both drawn from `paragraphsOf`.
- **The file**, `docxOf(doc)`: a .docx written with no library: a zip of stored parts (`zipStore`, `crc32`) with the least WordprocessingML Word opens
  (`[Content_Types].xml`, `_rels/.rels`, `word/document.xml`, `word/styles.xml`, `word/_rels/document.xml.rels`); A4, margins of 2.54 cm, Aptos 12, styles Title, Script
  Meta, Script Label (blue, bold, capitals, kept with the next paragraph) and Script Line. Made in the browser (`downloadScript`), so the deployed site has it too. Checked:
  Training Innovation's is 64 paragraphs, 659 words, 3 pages in Word itself.
- **The tile**, `ScriptDocTile` (`components/StoryboardScriptDoc.jsx`, `.sb-av-doc*`): under the film's name in the inspector, in every view of it (`sideHead` of the page);
  a click opens the window (`docOpen`), the arrow downloads.
- **The window**, `ScriptDocWindow` (`.sbw-*`, `components/StoryboardScriptDoc.css`), from the user's picture of Word: the title bar (W, Save, undo, redo; minimize, maximize,
  close), the tabs (File ... View, Home on), the Home ribbon (Clipboard, Font with "Aptos (Body)" 12, Paragraph), the horizontal ruler with its indent markers and a vertical
  ruler beside each page (centimetres from the margins), A4 pages on gray, the status bar (Section: 1, Page n of N, words, Focus, the three views, the zoom). It is a fixed
  layer on `<body>` in screen px, not in the board's world. The pages are cut by measuring each block (a scene is never cut) on a hidden copy as wide as a page's text.
  **The ribbon is a picture of Word's**: its buttons do nothing, but the pilcrow (the paragraph marks, on by default as in the picture). What works: File (Save a Copy,
  Close), Save, Ctrl+S, maximize, close, Esc, the zoom, selecting and copying the text. While it is open `document.body.dataset.sbwOpen` turns the page's keys off (the
  page's `down`, the film's frame keys).
- **A right-click on a line** (a scene's block): "Preview this line in the video" plays that line alone in a small player in the window's corner (`LinePreview`: the film's
  composition with `inFrame` / `outFrame` over the scene's seconds, its sound, the page's volume; it takes the floor, so the film on the page stops); "Go to this line on the
  video" closes the window and holds the film there; "Copy the line".
- **The document is a copy.** Nothing in the window or in the downloaded file changes the film's script; that is still the script box and the Titles tab.

Not done: the ribbon's formatting buttons, typing in the page, a document for a stitched (slides) video.

### Training Innovation: no press back to English, shorter pauses, two outlines on the records, and an illustration for what the records are useful for (the user, 2026-12-01; the changed line's voice made; LOOKED AT as stills in the narrator's and the motion variations; NOT played in motion, heard or rendered; `npm run build` not run)

**1 · No press back to English, every variation** ("in all variations no need to press translation again to go back to english in Any training can be instantly translated,
at a press of a button"). The cursor presses ES on the lesson's text, the text is in Spanish and outlined; then it swipes up to the quiz with NO second press: the text goes up
still in Spanish, the quiz is in English, and the header's language button turns back half way through that swipe by itself (`B.en`, no click; `textEs` keeps the text Spanish
until its screen has gone). Automated Coaching's way since 2026-11-20.

**2 · "It paused a lot here"** (of "... assigned as video, [pause 1.5] text, or audio [pause 5]"). Jessica left 7.5 s of silence for the "[pause 5]" that ends the line, and
the lesson heard in it takes 2.9 s. Two things:
- **A LINE THAT ENDS WITH A PAUSE IS CUT TO THAT PAUSE** (lib/remotion/cutVoiceMake.mjs `trimTail`, every film, on a line as it is made): when the silence measured after the
  last word is more than 0.3 s longer than the line's last "[pause N]" asked for, the file is cut 0.1 s after the asked pause (ffmpeg copies the frames) and measured again.
  What is typed is what is heard.
- the line's pauses are **1 and 3** (`NARRATION.divided`; they were 1.5 and 5): the video is seen playing through the first, the lesson is heard in the second.
Result: the line is 10.5 s (15.3 s before); the lesson is heard 23.1 to 25.8 s, the voice's file ends at 26.05 s, the next line starts at 27.2 s. The film is 195.9 s.

**3 · The records: two outlines, and nothing opens under the words, every variation** ("here no need to highlight 3 things that fast, start by perfomed by and then duration
that's it, do not jump as I saw for all variations"). Under "Each record shows when a training was performed, and the duration it took to complete it" the cursor opened
his lesson (its rows unfolding), the rows were outlined, then two columns: a list that jumped open and three outlines in four seconds. Now **his lesson is opened at the end of
the sentence before** ("... and for each person, every lesson": `B.lv[3]`, `B.recordsOn`), so its rows are there when the words come; "when": the **Performed At** column is
outlined; "duration": the **Duration** column, to the end of his words. Nothing else.

**4 · Variation 7 only: "Training records can be useful to improve curriculums, and to comply with regulatory audits" is an ILLUSTRATION** ("give me a better illustration
motion design that looks good for [it] instead of just showing a dashboard"). The report goes out of the picture (`look.motion.hideAt`: the film fades it, and it is no window
meanwhile) and components/remotion/MicroTrainingMotion.jsx `MotionUseful` draws (`look.motion.useful`: its beats, at his words):
- "Training records can be useful": a small deck of record rows under their name, big in the middle of the picture;
- "to improve curriculums": the deck goes up, a line is drawn from it to a **Curriculum** card at the left and records go along it; its lessons come in with the share that
  completes each; the weak one, the report's own (Ladder Safety, 72 %), is ringed in yellow, its bar grows to 95 % and turns green, "+23%" beside it;
- "and to comply with regulatory audits": the same to a **Regulatory Audit** card at the right; its four lines are ticked green one after the other, then a green
  "Compliant" seal is stamped on its corner.
Then the report is back for the Group by. The other variations keep the report with its two outlines for that sentence.

Frames: `exports/mt-frames/noen/`, `exports/mt-frames/useful/` (`motion`, `motion2`, `narrator`).

### No hint when the pointer is over a video (the user, 2026-12-01: "when I hover over video don't show that play. double click ..."; written, the pages load, NOT looked at in a browser)

The pictures of the videos had a `title` ("Play · double-click its words to retype them · right-click: ...") that the browser showed as a tooltip over the video: gone, on
the Remotion films (components/StoryboardRemotionCut.jsx), the stitched videos of All videos (components/StoryboardAllVideos.jsx) and the boards' players
(components/StoryboardPlayer.jsx). The comment tool still says "Click to put a comment here", and a stitched video "Getting ready…" while it is made ready. The double-click,
the right-click menu and the click to play are unchanged.

### The illustrations of the videos, each a clip of its own at the right of the videos (the user, 2026-12-01, on the Website videos page: "alll illustrations in videos put them to the right side of the videos in .../storyboard?video=website-videos so I can comment on them and then maybe get used for multiple videos"; files parse, the layout and the comments' keys checked as data, the pages answer 200; NOT run in a browser, looked at or played)

An **illustration** is a scene of a film that is DRAWN, not the product at work. On a page of videos (components/StoryboardAllVideos.jsx: All videos, Website videos) the
illustrations of a group's films stand **at the right of the group's videos, in two rows**, each as a video of its own: a teal title bar with its name and "Illustration ·
<film>", its picture, its bar (play, seek, time, volume, captions, fullscreen).

- **What it plays:** the film itself, the same composition, words and voice, in the telling the illustration is drawn in (`layout`, whatever variation the board plays),
  from the illustration's first second to its last, round and round (components/StoryboardRemotionCut.jsx `clip`: the Remotion Player's `inFrame` / `outFrame` / `loop`).
  Held, it stands on a picture 62 % into it; its first play starts at its beginning. Only the voice lines said in it are loaded (`only`, components/remotion/CutParts.jsx
  `CutVoice`). It is made ready only while it is on the screen.
- **Which:** `ILLUSTRATIONS[<board>]` in lib/storyboardIllustrations.mjs ({id, name, layout}); their seconds are the film's, said by its plan (`plan.illustrations`
  [{id, from, to}], plan seconds), so an illustration follows the voice as the film does. Training Innovation has nine: the pile of work, the logo and its micro-lessons, the
  two lessons and their time, a year of lessons, a lesson repeated month by month, a critical lesson, what the records are for (the motion look's), then the week calendar
  and the wall of lessons (the other tellings'). Certification Tracking and Workflow Automation are the product at work throughout: none listed.
- **Comments:** the Comment tool (C) or a right-click puts a pin on an illustration as on any video. They are kept in the film's board under
  `<film> · Illustration · <name>` and are THE SAME WHATEVER VARIATION PLAYS (lib/storyboardComments.mjs: such a title is never a variation's own). The inspector of the
  selected film lists them after the film's own, each with its illustration's name; a click stops that clip on it. `node scripts/storyboard.mjs vcomments --video <board>`
  lists them with the film's; `vcomment-set <board> "<film> · Illustration · <name>" <id> done=true` marks one done.
- **To use an illustration in another film:** that film's component draws the same piece (components/remotion/MicroTrainingMotion.jsx exports `MotionPile`, `MotionOrbit`,
  `MotionYear`, `MotionUseful`; each takes its beats or its state, nothing of this film), its plan lists it in `illustrations`, and a row is added under its board in
  `ILLUSTRATIONS`.
- Layout: lib/storyboardAllVideos.mjs `layoutAll` (`clipHeight`, `clipGap`, `clipsGap`; a cell has an `id`: a film's is its board, an illustration's `<board>#<id>`).

## A film's narrator is chosen on the page

The user, 2026-12-02: "give me different voices with samples to the right side", "make it possible to choose and use it for next generations". Files parse, the page answers 200; NOT opened in a browser, clicked or listened to.

- **Where:** All videos / Website videos, a film selected, the inspector's dropdown: Comments | Variations | Titles | **Voices** (`voicesPanel` in components/StoryboardAllVideos.jsx, `.sb-av-voice*` in components/StoryboardAllVideos.css).
- **The samples:** `node scripts/voice-samples.mjs` says the film's first lines with each voice of its `VOICES` list (20 American women from ElevenLabs' library; a library voice needs no adding to the account) into `public/voice-samples/<id>.mp3` + `index.json`. Already made ones are kept (`--force`: all again). To add a voice: a row in `VOICES`, run it again.
- **Play:** the round button plays that sample (one at a time).
- **Use** (dev only): `POST /api/storyboard/voice-use {board, voice: {id, name}, make}` (app/api/storyboard/voice-use/route.js). It sets the voice for every voice key of the film (`<cut id>`, `<cut id>-Narrator`) in `lib/remotion/filmVoices.mjs` (`FILM_VOICES`; lib/remotion/efficiencyVoice.mjs re-exports it and `voiceFor` / `voiceHash` read it), then makes every line of the film in it (`make: false` skips that). From then on every generation for that film is in that voice: the script box, the Titles tab, `npm run gen:voice`. Reload the page to hear the film in it.
- A line's audio counts only for the voice that says it (`voiceHash(text, key)`), so a film whose voice was changed with `make: false` is silent until `npm run gen:voice -- --video <board> --layout narrator` (and `--layout plain`).
- The render project (D:\Documents\Saas\videos) needs the new mp3s copied as after any voice generation.

## Training Innovation: the CEO's script and his review of 2026-12-02

The user, 2026-12-02: "in training innovation you will see that I changed the script, and I have there one comment I need u to fix ... the audio doesn't match the script
etc.. so fix everything, the visuals to follow script, do not change the titles/script I put in website now." The CEO's notes: `docs/meetings/2026-12-02-ceo-review.md`.
Looked at as stills (motion look, narrator's film, vertical film); NOT played in motion, listened to or rendered.

- **The script is the page's.** `NARRATION` in `lib/remotion/microTrainingCut.mjs` holds the saved lines as defaults; the saved words (`content/storyboard/website-micro-training.json`,
  `cuts['MT-Cut'].words['<id>:voice']`) are what is said. Every beat is placed at a word of its line (`saidAt(c, own, word, or, nth)`), so retyping a line moves its beats.
- **Heard after his last word.** A lesson read aloud or a video's voice starts once the narrator has stopped; the sentence stays for it: `c.tail` (seconds after the fitted
  scene, `lib/remotion/cutCore.mjs` `story`'s `until`). The plan's `lessonAudio` has three clips: the micro-lesson's text (`HEAR`), the checklist training's video in English
  and in Spanish (`LIFT_HEAR.en` / `.es`, texts in `LIFT_AUDIO`, made by `node scripts/generate-lesson-audio.mjs`).
- **The words on the screen are the words said.** `MOTION_WORDS` are excerpts of each line. A scene's words can change as the line goes on: `look.motion.steps[id]` =
  `[{at, key: [lines], plain: true}]` (`plain`: at the words' own size, lines fitted; without it, the bigger arrow call-outs of before). `components/remotion/MotionLook.jsx` `MotionKey`.
- **The micro-lesson (`divided`)**: `B.work` (three micro-trainings posted), `B.micro` (Fire Safety), `B.kind`, `B.open`, `B.play` ("video"), `B.page2` (swipe, "text"),
  `B.audioOn` ("converts"), `B.readOn` ("read"), `B.hear` ("hear": play pressed), `B.hearFrom` / `B.hearEnd`.
- **Day 1**: `DAY = 1`; `B.dayTwo` (the "2" underlined), `B.dayCells` (each lesson's cell), `pointAlong`.
- **The tablet (`knowledge`)**: `TABLET_WORK` (two claims, one close; `B.claims`), `stateAt().tablet.work` = {step, p, at}; the component builds a board a move
  (`running(list, {claimedAt, stoppedAt})`) and `MotionTablet` glides the card. Then `B.menu`, `B.item`, `B.company` (the item on the company: `KB.company`, a picture through
  `KnowledgeBase`'s `item.node`), `B.lesson` (it folds, `KB_CLOSE`, and the training opens), `B.kbPlay`.
- **The checklist's training**: two screens (`SHEET`: video, quiz). `B.vidPress` / `B.vidPlay`, `B.enFrom`; `B.es` (ES pressed, the title outlined), `B.esPlay`, `B.esFrom`;
  `B.flip1` (swipe to the quiz), `B.ticks`, `B.submit`, `B.failed`, `B.flipBack`, `B.replay`, `B.flip2`, `B.fix`, `B.submit2`, `B.passed`, `B.step5` (step 5's Yes:
  `LearningStage` `s.step5` / `s.pressing5`, target `yes-5`), `B.workOut`.
- **The second title**: `planned` (`INTRO_TITLES.planned`), a closing-marked sentence between `retry` and `auditOpen`.
- **The test**: `B.a3` (the right answer), `B.none`; `stateAt().test.none`, `link-3`; the pill is `.rc-wm-none`, target `no-training`, level with `testPlaces().none`.
- **The line-ups**: `LINE.desk.col` / `LINE.mobile.col` say which sets are one column (`pair`, `weeks`, `critical`; the mobile pair already was) and how big; `Column` in
  `components/remotion/MicroTrainingCut.jsx`. `days` is still a row.
- **The records' illustration**: three cards (`USE.left` / `mid` / `right`, drawn `USE.k` their size), beats `sc.rates` (the Insurance card) and `sc.lower` (its premium).
- **The Group by and search scenes are out** (the user, later that day: "remove the scenes after 4:23 to the conclusion at 4:53"; the CEO had said of the grouped-by line "I
  don't need this here"): `GROUPING = false` in the plan. The sentences `groups`, `byMission`, `byPerson` are not made, their beats are `Infinity` (nothing of them is pressed
  or drawn), `B.artOut` and the closing title follow `useful`, and in the motion look the report stays out after the illustration (`hideAt`). Their code, `SAYS`, `NARRATION`
  and saved words are kept: `true` gives them back. 31 lines, 273.1 s with the narrator.
- **The typos are fixed** ("quickly", "unparalleled"; "accessible to them" was already right in what is saved), in the saved words and in `NARRATION`; their voice made again.
- **How a word is said: `SAY_AS`** (the user: "the voice says Taskmayvrick instead of Taskmaverick"). `lib/remotion/efficiencyVoice.mjs` `SAY_AS` = [[what is written, what
  the voice is sent]] (Taskmaverick → "Task Maverick"), `saidAs(text)`; `lib/remotion/cutVoiceMake.mjs` applies it to the text it sends to ElevenLabs and to nothing else, so
  a line's hash, captions and words on the screen do not change and lines already made still count. To make a line again with it:
  `node scripts/generate-voice.mjs --video <board> --layout <layout> --line <id>[,<id>]` (`again` of the maker). Done for this film's closing line, both tellings; its two other
  lines with the brand (`brief`, `divided`) were not made again: nobody said they were wrong. Every film's lines made from now on get it.

## The narrator's words are measured in his audio

*(the user, 2026-12-02, of Training Innovation: "fix timing in first video". Looked at as stills at the moments that changed; NOT listened to, NOT played in motion.)*

**What was wrong.** Everything a film does at a word of the narrator's line is placed by a clock of that line, `voiceClock` (`lib/remotion/efficiencyVoice.mjs`): a plan's
`saidAt(c, own, word)`, the words that turn white under the label, the captions, a title lit word by word. That clock only GUESSED where a word falls: the line's seconds
shared out by letters. Compared with the audio (each file transcribed with word times), the guess was 0.3 to 0.7 s LATE on most words (a voice lingers on a sentence's last
word and leaves a third of a second of silence after it), and up to 2.5 s late round a pause that was not where the manifest said: in "... on a daily, [pause] weekly,
[pause] and monthly basis" the day, the week and the month were outlined about a second after their words. Four lines also had the length of ANOTHER TAKE in the manifest
(`dashboards` 7.86 s for a 7.37 s file, `overtime`, `brief`, `postponed`), which put their pauses at the wrong silences.

**What it is now.** A line can have its words MEASURED: `words` in `lib/remotion/cutVoiceAudio.mjs`, one `[from, to]` a word (seconds from the audio's start), packed as
`"from,to from,to"` in hundredths. `voiceClock` takes `measured: {pauses, words}`; with as many `words` as the line has, each word is where it is heard and a pause is the
silence between its neighbours; with none, the letters as before. Read through `cutVoiceMeasured(key, id, lines)` / `cutVoiceWords` (`lib/remotion/cutVoice.mjs`: only when
the audio was made for exactly those words). Used by: cutCore's `saidOf` and the opening title (`titleSaid.starts`), the four website plans' `saidAt` (`foundIn`),
`captionCuesOf`, `TypedTitle` / `ClosingTitle` (CutParts.jsx), the motion look's titles (MotionLook.jsx `timed`).

**Where the words come from** (`lib/remotion/cutVoiceAlign.mjs`, pure):

- **a line made from now on**: the maker (`lib/remotion/cutVoiceMake.mjs`) asks ElevenLabs for `/with-timestamps` (the audio and the time of every character);
  `wordsFromChars` lays the line's words on those characters (the `<break>` tags and `SAY_AS` spellings passed over). If that answer cannot be used, the plain audio is asked
  for as before and the line is placed by its letters. The maker also re-reads each kept file's real length. Seen working: the line the user made again on the page that
  night (`records`) came with its 16 words.
- **a line made before**: `node scripts/align-voice.mjs --video <board>` (the telling the board plays; `--layout plain` or a layout's name), `--key <voice key>`, `--all`,
  `--line a,b`. It runs `scripts/align-voice.py` (faster-whisper large-v3 on the GPU; **each stretch of speech between two silences is transcribed BY ITSELF**: whisper's
  word times are wrong round a pause, a word after a silence being given a start inside it), `wordsFromHeard` lays what is heard on what was written letter by letter, and
  `keepHeardWords` writes `words` and the file's real `duration` into the manifest. Nothing is sent anywhere and no audio is changed. Needs Python with faster-whisper.

**Measured so far**: `MT-Cut-Narrator` (31 lines), `MT-Cut` (31), `CT-Cut-Narrator` (19). Every other film's lines are still placed by their letters until
`align-voice.mjs` is run for them (`--all`: about 700 lines, minutes). Training Innovation's beats now land on their words (the day at 55.29 s for "daily," said from 54.76;
the week 56.57 / 56.53; the month 58.00 / 57.83).

**Not changed, a pacing choice left to the user**: between two sentences the narrator is quiet about 2 s in every film (the file's own trailing silence, the pad after it,
the wait a label's slide-in was given, which the motion look does not even draw).

## Certification Tracking's Variation 5: the motion look

*(the user, 2026-12-02: "make the second video same style as first video variation of motion"; asked which one I took as the example: Training Innovation's Variation 7.
Looked at as stills from end to end (the narrator's film too, seen for the first time); NOT played in motion, listened to or rendered. It plays; Variations 2 to 4 are
untouched.)*

The look `remotion-narrator-motion` on `website-certification` (v5, "Motion look"): the narrator's film, the same words, voice and seconds (103.0 s), layout
`'narrator-motion'` (`MOTION_LAYOUT`, `lib/remotion/certTrackingCut.mjs`). What it is made of is `look.motion`, returned by `motionLook()` at the end of `build`
(`lib/remotion/motionCore.mjs` says what each part is):

| | |
|---|---|
| **tones** | pale for the title and scene 2; BLUE from the seal on, behind the page's window; pale from the camera's move on (`B.pan`, out of his phone) and for the closing title under the logo |
| **scenes** | scene 2, "There is no need for managers to manually track them", is **the certificates tracked by hand**, not the clipboard |
| **cams** | a slow push through the pills; INTO the seal (x16); the page a WINDOW (`WINDOW_LOW` to `WINDOW`, a spring) pushed in to the picture's edges a second before its first outline; `ROWS` while his certificate's rows are opened and outlined, and again for each item's Validity; slow pushes after the camera's move |
| **steps** | a line with two parts changes its words as he goes on (`page`, `issued`, `tasks`, `taskSteps`, `notified`, `renew`, `multiple`, `manualUpdate`) |
| **enters / exits** | his phone rises each time it comes over the page (`lessons`, `drill`, `renew`); the upload, the drill and the page go up a little as they fade |
| **em, logo** | the titles' bold words; the logo over the closing title |
| **pageAt** | on from `B.web`; off in 0.3 s at `B.pan` |

**The certificates tracked by hand** (`components/remotion/CertTrackingMotion.jsx` `MotionNotes`, `.rc-ctm-*`; the plan's `scenes.notes` {from, seal, pops, ticks, late,
gone, push, out}, on the clipboard's own beats): a blue SEAL with the product's certificate icon pops in the middle (`SEAL`); round it a pill a certificate (the
clipboard's rows, `SHEET`: its name, the date it expires, a box) pops one after the other at its own angle; "managers ... manually": the boxes are ticked one after the
other (`B.ticks`); "track": the one whose date has passed turns red, "Expired" (`B.circle`); "them": all gray, are struck through and fall (`B.strike`); a green check pops
on the seal, two rings round it. Then the camera goes into the seal: its blue IS the next backdrop (the tone flips from the seal's middle as the camera gets there), and the
Certifications page rises out of it as a window.

**What the plan does differently in this layout** (`motion` in `build`): the key words (`MOTION_WORDS`, excerpts of the narrator's own lines with the part that matters
between two `*`; under the page one line of at most 46 letters, beside the phone lines of at most 20); as the camera moves on, the page FADES WHERE IT STANDS in 0.3 s
(`pageOut`) and does not slide off to the left (the window's bar is drawn by the frame where the page stands); `illustrations` is the `notes` clip (`clipboard` in the
other tellings; both are rows of `ILLUSTRATIONS['website-certification']`). In the component: `mo` / `move` (the horizontal film only), `MotionNotes` in the clipboard's
place, `Certs`' `tight` (the three certificates at `certYOf(true)`: the key words under them are bigger than the band's sentence and stand 62 px higher with the captions
on).

**Seen on the frames and put right**: the zoom on the rows was 1.25 about y 120, which sliced the top bar's words and left a sliver of the details panel at the right; it
is `about(1.27, 0, 42)`: the top bar whole, the table up to its widest tag (x 1258; the panel starts at 1267, measured on the picture). The late certificate's pill, wider
once it says "Expired", stood past the picture's right edge with the camera 7 % in: moved left. The page is not pushed while a phone is over it: a push about the middle
cuts the page's left edge (its toggles are 18 px from it), about the left it cuts the phone.

**Registered** as Training Innovation's motion look is: `lib/remotion/cuts.mjs` (`layouts['narrator-motion']`), `lib/remotion/cutTitles.mjs` (`VOICED_BOARDS`),
`lib/storyboardVariations.mjs` (the look's `boards`), `lib/storyboardIllustrations.mjs`, and the videos project (`src/ctcut/cutPlan.js` `MOTION_FRAMES`, `Root.tsx`
`CT-Cut-Narrator-Motion` and `-Captions`, `npm run render:ct-cut-narrator-motion` / `-captions`). The variation was added with
`node scripts/storyboard.mjs variation-add remotion-narrator-motion "Motion look" --video website-certification`.

**To give another film the motion look**: (1) a drawn scene of its own for each sentence that is not the product at work (a file beside its component, its beats in
`scenes`), with a flat blue shape in the middle for the camera to go into if a page follows; (2) `MOTION_LAYOUT`, `MOTION_WORDS`, `MOTION_EM` and `motionLook()` in its
plan, `look: {keywords: true, captions: true, motion}`; (3) `mo` / `move` in its component; (4) the registration above; (5) shoot it
(`node exports/mt-frames/shots.mjs --board <board> --layout narrator-motion --times ... --sheet 3x3`; `--eval <file>` runs a script on the page at each time, to measure
where things are).

## An outline of the page goes under the phone

*(the user, 2026-12-03, of Certification Tracking's motion look, with a picture of "The Task Joins The Certificate": the drill's row outlined right across the opened mission at
the page's right: "there is this issue where the highlight goes over the right side". Looked at as stills in the motion look, the narrator's film and the vertical film; NOT
played in motion.)*

**Why it happened.** The yellow outlines are one layer over ALL the art (`.rc-marks`, z-index 30 in the stage; the art is z-index 1): whatever a film puts over its page (a
phone, an opened mission), an outline of the page is drawn over that too. A cell's outline never showed it; a WHOLE ROW's did, since the row runs under the phone.

**What it is now.** A mark can say where it is drawn, `on`:

- nothing: the frame's own layer, as always (`<Marks cut t stage/>` in `WideFrame` and `MotionFrame` draws only the marks that say nothing);
- `on: 'page'`: the mark belongs to the page. The FILM draws those, in a layer of its art between the page and what stands over it:
  `<Marks cut={cut} t={t} stage={stage} on="page"/>` (`components/remotion/CutParts.jsx`). The vertical frame draws every mark whatever it says (`all`): nothing stands over
  the page there, and it is unchanged.

A plan pushes such a mark itself: `st.marks.push({from, to, targets, pad, within: null, on: 'page'})`.

**Certification Tracking** (`lib/remotion/certTrackingCut.mjs` `rowMark`; every telling): the two rows outlined while a mission is open over the page, the CPR card's
("... the card is added to his certificate") and the drill's ("... the task joins the certificate"). In the component the layer is `.rc-ct-pagemarks` (z-index 5: the page is
4, `.rc-ct-over` 6), so the shade and the mission's shadow fall on the outline as on the page; inside it `.rc-ct-pageclip` cuts the layer at the phone's middle
(`OVER.x + OVER.w / 2`), or the outline's right end came out again in the 30 px strip at the phone's right, a yellow stub (seen on the first frames). The other outlines of
that page (a cell, a column, the rows outlined before any phone) are not near the phone and are drawn as before.

**For another film** with a phone or an opened mission over a page (Automated Certification, the films with `.rc-*-over` layers): if it outlines something of the page that
reaches under the phone, push that mark `on: 'page'` and draw `<Marks ... on="page"/>` in a layer just over the page, cut at the phone's middle.

## Training Innovation: the CEO's review of 2026-12-03

*(the user, 2026-12-03: "before doing next video, hear this video and watch the frames, it's my ceo's notes"; an 18 minute recording of the CEO going through Variation 7,
the motion look. Notes, his words and a table of what was done for each: `docs/meetings/2026-12-03-ceo-review.md`. Looked at as stills in the motion look, the narrator's
telling and the vertical film; NOT played in motion, listened to or rendered. Two narrator's lines made again.)*

**What changed in every telling of the film** (`lib/remotion/microTrainingCut.mjs` + `components/remotion/MicroTrainingCut.jsx`):

- Three flags beside `GROUPING`: `REPETITION` (the sentence "Repetition can be essential ..." and its scene), `RETRY` ("With the right answers, the quiz is passed ..."),
  `CLOSING` (the closing title). All false: the film goes from "over time" to the critical lessons, and ends on "... to negotiate lower insurance rates". True gives each
  back; the saved words are kept.
- **A press and its sound are one moment.** The micro-lesson's play, the training video's play and the Spanish video's play are each pressed after the narrator's last word
  (`PRESS_AFTER`), and the sound starts at the press. For the translation: ES, then play.
- **The tablet's moves are straight lines** (`TABLET_WORK`): the mission of row 1 is claimed to row 1 of Claimed, the one of row 2 (now) to row 2 under it, then row 1 is
  closed to row 1 of Closed. A claimed mission keeps the row it landed on: `lane` on a mission, read by `demoColumnMissions` (`lib/automationState.mjs`; with no `lane` the
  column is ordered as before, newest first).
- **The quiz**: failed, the lesson's video again, then the quiz comes back EMPTY, is answered right, and says "Success! You passed the quiz." in green (`passed` of the
  paged quiz; `.rc-lsn-note.is-pass`), outlined; then the checklist.
- **The audit and the test are already open as their sentence starts** (`B.openAudit`, `B.openTest`: the card-then-open happens before; the header's type is outlined at
  "audits" / "test"). This is the CEO's "start where the point is"; the card and its type still come first where a mission is introduced.
- **The audit**: three Pass / Fail questions and nothing else. Fail is pressed, THEN its photo unfolds under it (`s.photo` 0..1 of ReactiveStage `AuditPanel`, additive),
  THEN one "Clear Exit Routes" card pops level with the Fail, a straight arrow to it, and four faces come out under it one by one on a small stem (`AUDIT_TEAM`, `B.team`,
  `.rc-wm-stem`), the card and its people outlined as one. One card, many people: never the card once per person. The page is drawn at the size that holds it WITH the
  photo (`AUDIT_FIT` 1.14, measured), so it does not shrink as the photo comes.
- **The test**: Yes / No questions (`TEST`, `TEST_ANSWERS`), so a wrong answer reads as wrong.
- **The report**: his lessons are listed under him and none is opened. For "Each record shows when ... and the duration ..." the Personal Board's **History** pops out of
  those lessons over the report (`HIST`, `HistoryPop`: the product's `OverviewBoard` in a rounded window with a deep shadow, the report dimmed a little behind), a row each
  time a lesson was closed, newest first (`historyRows`, `HISTORY_COLUMNS`); Closed At, then Duration, are outlined as whole columns (`stairsOf`, `BoardMarks` with
  `layer="hist"`). The vertical film draws it as a card of its own (`CompactBoard`) with the eight records the outline goes down to.

**What changed in the motion look only**:

- **No lull between two statements**: `TIGHT = {pad: 0.2, out: 0.3, lead: 0.15}` in `lib/remotion/cutCore.mjs`, asked for with `story(words, {tight: TIGHT})`. Between the
  end of one line and the start of the next there were 1.5 s whatever the film (the words stay 0.3 s, take 0.58 s to go, the next blue label slides in alone for 0.74 s
  before the voice). The motion look has no label to wait for: 0.55 s now. The other tellings keep their wait.
- No key words while "No Training Needed" stands, and that label is level with its answer with a straight arrow (`level` of `Test`; the narrator's telling has its words
  down right of the mission and keeps the label over them).
- During the quiz taken again the key words go on to the end of his line ("Until The Person's Competence / Is Fully Confirmed").

`ILLUSTRATIONS` rows can say `off: true` (`lib/storyboardIllustrations.mjs`): "A lesson repeated, month by month" is off with its scene. A row the plan does not list would
play the whole film as its clip.

**The CEO's rules for every film**, from this review: keep moving (no silence between two statements beyond a breath); a button is pressed when its sound starts; say a
thing once; start where the point is; what triggers a thing comes before it; one card, many people; a wrong answer must read as wrong (Yes / No, not True / False); no
words over what the picture already says; a detail that lives on another board is that board popped over the page with a shadow.

## A mission's mark is Taskmaverick's logo

*(the user, 2026-12-03, with pictures of a rainbow circle on a small lesson card and on the "Training Records" card of Training Innovation's motion look: "do not use this
logo, use taskmaverick's logo". Looked at as stills.)*

The small lesson cards of the wall and of the year (`.rc-wm-mini-top`, `components/remotion/MicroTrainingCut.jsx` and `MicroTrainingMotion.jsx`) and the record on top of
the "Training Records" deck (`.rc-wmm-use-rec`) had a conic-gradient circle where the product's card has its logo. They now draw `/mission-logo.png`, a plain `<img>` as
`MissionChip` does. **Rule: any card or record drawn for an illustration carries Taskmaverick's own logo, never a stand-in.**

## Workflow Automation's Variation 5: the motion look

*(the user, 2026-12-03: "do next video", after Training Innovation's Variation 7 and Certification Tracking's Variation 5. Looked at as stills from end to end, and at every
changeover between two lines; NOT played in motion, listened to or rendered. It plays; Variations 2 to 4 are untouched. No voice was made: the words are the same.)*

The look `remotion-narrator-motion` on `website-workflow` (v5, "Motion look"): the narrator's film, the same words and voice, layout `'narrator-motion'` (`MOTION_LAYOUT`,
`lib/remotion/workflowCut.mjs`), 168.7 s (the narrator's telling is 196.2 s: the difference is `TIGHT`, the 0.55 s between two lines the CEO asked for the same day).
What it is made of is `look.motion`, returned by `motionLook()` at the end of `build`; its drawn scenes are `components/remotion/WorkflowMotion.jsx` + `.css` (`.rc-wam-*`):

| Scene | Narrator's line | What is drawn |
| --- | --- | --- |
| `nudges` (`MotionNudges`) | "There is no need for managers to constantly guide them, and remind them" | a megaphone's disc; what a manager keeps saying flies out of it as pills ("Did You Restock?", "Any Update?" ...), then reminders with a bell; all of it grays, is struck and falls; the camera goes INTO the disc, whose blue is the next backdrop |
| `dial` (`MotionDial`) | "Taskmaverick automatically guides and reminds teams, to ensure timely executions" | the product's mark in a clock's dial, a mission a person round it with its hour, a bell on each, the hand going round once and each mission checked as it passes |
| `day` (`MotionDay`) | "Constantly engaging teams increases efficiency, by reducing downtime between tasks" | three people's day as bars with "idle" gaps, the gaps closing and the time won lighting up yellow |

The rest is the film's own art with the look round it: pale and blue backdrops that flip with a circle (`tones`), the three phones rising, the team's board as Increased
Efficiency shows it (its own camera inside the art: no stage camera there), the planning page a WINDOW that rises tilted and is pushed in to the picture's edges a second
before its first outline (`pageAt`, `pushIn`), the tablet tilted in space each time it comes back (`enters`), titles in the middle on the blue, the closing title under the
logo, key words that are excerpts of the narrator's lines (`MOTION_WORDS`, `steps` where a line has two parts).

Two things fixed on its frames: the three phones are seen from a little further back (`about(0.95 → 0.985, 800, 860)`: a face sits on each phone's island and a push to
1.04 cut the faces at the picture's top edge); and the team's missions start to be posted at "work missions" (`firstPost`, the motion look only), not 1.5 s into the line
over an empty picture.

Registered as the two other motion looks are: `lib/remotion/cuts.mjs` (`layouts`), `lib/remotion/cutTitles.mjs` (`VOICED_BOARDS`), the look's `boards`
(`lib/storyboardVariations.mjs`), `ILLUSTRATIONS['website-workflow']` (`nudges`, `dial`, `day`; `shifts` for the other tellings), the videos project
(`WA-Cut-Narrator-Motion` and `-Captions`, `npm run render:wa-cut-narrator-motion`).

Seen and left: for 0.3 s two key-word steps cross where a line has two parts (as in the two other motion looks). Certification Tracking's motion look got the same 0.55 s the same day: see "The CEO's rules of 2026-12-03 in Certification Tracking and Workflow Automation".

## The CEO's rules of 2026-12-03 in Certification Tracking and Workflow Automation

The user, 2026-12-03, after the review of Training Innovation: "based on these new notes fix next video, and then fix the next one too with this motion design style and
comment of ceo". Read as: Certification Tracking (video 2), then Workflow Automation (video 3), each checked against the ten rules of
`docs/meetings/2026-12-03-ceo-review.md`. Looked at as stills (the motion look, then the narrator's telling and the vertical film at the scenes that changed); NOT played in
motion, listened to or rendered. No voice was made: no line's words changed.

### Certification Tracking (`lib/remotion/certTrackingCut.mjs`)

- **Keep moving**: its motion look has `TIGHT` (`story(words, {tight: layout === MOTION_LAYOUT ? TIGHT : null})`): 0.55 s between two lines. The other tellings keep their wait.
- **Say a thing once**: `STEP_LINES = {active: false, added: false}`. Two of MY step lines said again what the script line before them had just said: "His certificate
  then turns Active, on its own" (after "A person is automatically issued a Certificate, upon completing the required Courses") and "Once uploaded, the card is added to his
  certificate" (after "Licenses and other credentials can be uploaded into a Certificate"). They are not said any more, in EVERY telling; what each showed is shown under the
  line before it. `true` gives a line and its own scene back; its saved words and its voice are kept. 16 lines (18 before).
- **`issued`**: his four lessons are closed from "automatically" on, the last by "completing", then the certificate's Status turns Active on the page, outlined, under the same
  line (`B.closes`, `B.active`). The motion look's key words change at "upon" (`B.upon`), where they changed at the first lesson's close.
- **Start where the point is, `upload`**: the Upload CPR Card mission is ALREADY OPEN as the sentence starts (no card posted, outlined and pressed first: that took most of the line). "uploaded": Add document is pressed, his card attached, outlined; "Certificate": its row comes into the certificate on
  the page, outlined in the page's layer (`on: 'page'`). `B.upPost` / `B.openUp` are 30 s before the scene: the mission comes in open, its timer already running.
- **One screen at a time**: his lessons' phone has gone before that opened mission comes (`B.lessonsOut = B.up - XF`); the page's shade does not blink between the two
  (`handOver`). With the step line `added` back, the phone's board cross-fades into the next one's as it did.
- Lengths: 79.5 s in the motion look (103.0 s before), 93.0 s with the narrator, 115.2 s plain.
- **Left for the user**: the script's own pair "If an item is included in multiple Certificates, renewing the item updates all Certificates" / "There is no need to manually
  update each and every Certificate with the renewed item" makes one point twice by the CEO's rule. They are the narration's lines, not mine: not cut.

### Workflow Automation (`lib/remotion/workflowCut.mjs`)

It already had the motion look and `TIGHT` (Variation 5). Checked against the ten rules: nothing is heard in it (no press waits for a sound), its two step lines add
information, its checklist is open as `translate` starts, its tickets come after what raises them. ONE fault:

- **Straight lines** (rule 10): the on-demand request was posted on Open's 4th row and flew up to the TOP of Claimed, a diagonal across the board, then closed from there. Now
  every column of the tablet's second and third stays is in lanes (`lane`, lib/automationState.mjs, as Training Innovation's tablet): when the tablet comes back for the
  request (`B.dem`: two hours later by the board's own clock) one more mission is being done (`LATER`, "Sort The Returns", Anna F), so Claimed and Closed hold three each
  and the request lands on ITS OWN ROW in both: Open row 4 → Claimed row 4 → Closed row 4. The film's three other moves (Ben R's claim of Restock Shelves, its close, his
  claim of Clean The Workspace) leave from row 1 and land on row 1, as they did. `lanes` is false while the tablet is seen before (the Knowledge Base scene): that board is
  unchanged. Every telling.
- Why a card was added and not a rule changed: under "lands under" a move is straight only when the mission's row is free in the next column; the request is on row 4 (a new
  mission is at Open's bottom), Claimed held two. A claim alone can never even them out (each one takes a mission from Open and gives one to Claimed).

### Every motion look: where the cursor comes in

`spotAt` (components/remotion/CutParts.jsx): a motion look has no band, and the hand came in at a fixed (560, 790), ON the key words of Certification Tracking and Workflow
Automation. It now comes in at the key words' left and just OVER their first line (`kr.x - 44`, `kr.y - CURSOR.h - 6`): the hand is 52 x 64 under its fingertip, and from the
words' own height it swept over their first letters on its way up to the art. Seen on the three films' frames.

### To do the same in another film

Go through the ten rules one at a time against the film's lines and frames: (1) gaps between lines, (2) presses that start a sound, (3) a step line that repeats the script
line before it (mine: cut behind a flag; the user's: flag only), (4) a sentence about what is in a mission that spends itself on opening it, (5) what stands there before its
trigger, (6) the same card once per person, (7) True / False, (8) words over what the picture says, (9) a report that shows what the product does not, (10) EVERY claim and
close on a board: shoot them and look for a diagonal.

## A yellow outline is always clear of what it marks, and has its shape

The user, 2026-12-03, of all the videos, with two pictures (a table's cell "365 Days" whose yellow lay on its "3"; Workflow's visitor's phone outlined ON its bezel, inside
its metal edge, with corners far squarer than the phone's): "the highlight sometimes overlap with what it highlights. so it needs to always be bigger. and sometimes we
don't highlight exactly following the border of what we are highlighting". Looked at as stills in Certification Tracking, Workflow Automation (the motion look and the
vertical film), Training Innovation, Improved Quality, Live Oversight, Automated Coaching, Reactive Training and Requesting Maintenance; NOT played.

ONE place, for every film: `MARK` (lib/remotion/cutCore.mjs) and `outlineOf` (components/remotion/CutParts.jsx), which `Marks` and the cursor's `point` stops use. A film's
plan still says only what is outlined and a `pad`; the shared code decides where the yellow is drawn round it:

- **Clear.** The line is 6 px thick INSIDE its box (`.iq2-mark`), so a `pad` under 6 put yellow on the target. The yellow's inner edge is now at least `MARK.clear` (4 px)
  from what it marks, wherever there is room (`need` = 10 px out, or the plan's `pad` if bigger).
- **Its shape.** The corner is the target's own (`cornerOf`: its radius, or that of the one child that fills it) plus how far out the line is, never under `MARK.soft`
  (12 px): a pill is outlined as a pill, a card as a card, a phone as a phone. A target that fills (90 %, `MARK.fill`) a rounded thing that is painted or clips is outlined
  as that thing.
- **A phone** (`Device`, not `bare`): 8 px further out, round its metal edge and side buttons.
- **Packed things.** Room is measured to the neighbours on each side (`roomAround`). A side with a small gap: the line is in the middle of the gap. A side with none (a
  table's row, a cell, a row of a list): the line stays on the boundary, out only as far as the target's own content needs (`contentInsets`), so a row's outline does not
  lie on the rows over and under it, and a cell's numbers are not touched.
- **A mission card's type** (`.chip-kind`) is outlined with its logo and points (`.chip-id`): the label alone has 6 px to each.
- **Inside a phone's screen** an outline stays `MARK.inset` (3 px) inside the screen and takes the screen's round corners where it reaches them: it never lies on the bezel.
- **Never cut by the picture:** it is kept 2 px inside what is seen (the picture, or the vertical film's window).

Left as they were: an underline (`kind: 'under'`); a dashboard's columns (`BoardMarks`, components/remotion/BoardParts.jsx: its own geometry); `.iq2-mark` itself, which the
demos share. Two things outlined side by side with no gap still meet in one thick line.

To look at the outlines of a film: `node exports/mt-frames/shots.mjs --board <board> --layout <layout> --out <folder> --range a,b,2 --eval exports/mt-frames/marks-eval.js > <folder>/marks.txt`
(it prints each outline's box, corner and the clear px on each side), then `node exports/mt-frames/mark-crops.mjs <folder>` for close-ups; `bash exports/mt-frames/marks-batch.sh` does it for seven films.

RULE: a new film does nothing for this; it says its targets and the shared code places the yellow. Do not work round it with a film's own outline.

## Workflow Automation: three more drawn scenes, and a camera on the planning page

The user, 2026-12-03: "there is some scenes in workflow that would need some more illustrations or some more animation". The user named none: the film was shot from end to
end (170 frames) and the scenes with little to look at were picked. THE MOTION LOOK ONLY (layout 'narrator-motion'; `motion` in lib/remotion/workflowCut.mjs): the narrator's
film, the plain one and the vertical one are unchanged (196.2 s / 220.7 s as before); same words, same voice, the motion look is still 168.7 s. Looked at as stills, NOT
played, listened to or rendered.

| Line | Was | Is |
|---|---|---|
| "Reward points can be added to missions, to increase team motivation with gamification" | the points popped on the tablet's missions, too small to see | at "to increase" the tablet glides left (`LEFT_CAM`, as for the concerns) and THE TEAM'S SCOREBOARD pops at its right: the points of the three missions done fly from their cards to who did them, the totals count up, Anna F (the best performer of the line before) goes up to first and gets a star; the tablet is back before the Knowledge Base |
| "Complex processes can be built in Taskmaverick to address a variety of conditions" | a title alone on the blue, 5 s | A PROCESS THAT BUILDS ITSELF round the title: one mission, three at once, one, another, a condition's diamond, its two outcomes (one checked, one dimmed); the lines are drawn one after the other, then yellow dots run along them |
| "Taskmaverick empowers bottom-up leadership, by eliminating the need for micro-management" | a title alone on the blue, 5 s | THE TEAM TAKES THE LEAD: scene 1's megaphone over the title; "bottom-up": the five faces pop under it, yellow arrows rising from each; "eliminating": the megaphone is struck in red and grays, each of them is checked |
| the planning page (four lines) | edge to edge, never moved, its numbers small | once the location is opened the camera goes IN on its rows (`PLAN_IN` = `about(1.2, 0, 0)`: the page's top left corner stays), and back out as the page goes |

- The scenes: components/remotion/WorkflowMotion.jsx `MotionScore`, `MotionFlow`, `MotionRise` (+ .css, `.rc-wam-score`, `-rank`, `-gain`, `-flow`, `-node`, `-cond`, `-boss`,
  `-lead`); their beats are the plan's (`motionScenes()`: `score`, `flow`, `rise`; `B.gameOn`, `B.gains`, `B.gameTop`, `B.gameWin`, `B.gameEnd`, `B.gameBack`), each at the
  narrator's word (`saidAt`, `heard`). Layers `score`, `flow`, `rise` in components/remotion/WorkflowCut.jsx.
- The scoreboard's people and points: `SCORE` in the plan; a mission's points go to who did it (`DONE`). Anna F rises because "The best performers are always recognized"
  was about her mission the line before; Dan K and Leo T, whose missions raised concerns, get their points but do not pass anyone.
- No words are drawn: names and numbers on the scoreboard, nothing on the process's missions (Taskmaverick's logo and two bars) or round the team.
- They are clips on the Website videos page too: `ILLUSTRATIONS['website-workflow']` (`score`, `flow`, `rise`) and the plan's `illustrations`.
- The camera on the planning page is mine, not asked for by name: a row's outline that reaches past the picture is closed 2 px inside it (the outline rule above). To take
  it out: the two keys with `PLAN_IN` in `motionLook`'s `cams`.
- Left as it was: "The best performers are always recognized, and the worst are easily identified" (the names popping onto their strips, Increased Efficiency's way).
## Workflow Automation: solid rows, the schedule hovered, and a section lit by zooming in and dimming the rest

The user, 2026-12-03, three remarks on the film. Every telling (the motion look, the narrator's film, the plain one, the vertical one); same words and voice; the motion look
is still 168.7 s, the narrator's film 196.2 s, the plain one 220.2 s (it was 220.7 s: hovering takes a little less than the three outlines did). Looked at as stills in the
motion look, the narrator's film and the vertical film; NOT played in motion, listened to or rendered.

**1. "sometimes some section are fade out, they should look 100% solid when expanded!"** The rows of a group that opens came in 0.12 of the way apart whatever their number,
so with six teams the sixth row stopped at 72 % for good. `RowPop` now shares the way out among the rows it has (`gap = min(0.12, 0.4 / (rows - 1))`): every row is fully
there once its group is open. In components/remotion/WorkflowCut.jsx and components/remotion/PlanningCut.jsx (Precision Planning's film has the same page: its stage page
answers, its frames were not shot again). RULE: an opened group's rows are 100 % solid; a row is never left part-faded.

**2. "in Scheduling can be flexible. Each mission can be planned to recur at specific times show scheduling by hovering over the different times of one mission, do not
randomly highlight and jump between highlights."** It outlined the three missions, then one, then another. Now NOTHING IS OUTLINED under that line: at "flexible" the cursor
opens Operations; then it stays and HOVERS THE TIMES OF ONE MISSION, the one that recurs (`RECUR`: Restroom Cleaning, 9 AM, 12 PM, 3 PM), from left to right; at each, the
count in that hour gets a yellow chip and stays lit, so does its hour in the header, and the mission's row is tinted.
- A new cursor stop, `hover(from, target)` (lib/remotion/cutCore.mjs `cursorPlan`): the hand goes onto a thing and stays, pressing nothing. `spotAt`
  (components/remotion/CutParts.jsx) puts the fingertip just UNDER the middle of what is hovered, by the size of its type, so the hand never covers the number it shows.
- The plan: `B.hovers`, `HOVER_HOLD`, `stateAt().plan.hover` ({id, row, cells: [{h, lit, on}]}). The picture: `HourHover` (WorkflowCut.jsx) sets `data-wa-lit` on the cells
  (`[data-hour]`, components/sections/PlanningStage.jsx and the vertical film's components/remotion/PlanningCard.jsx: additive); the chip is `.rc-pl-page [data-wa-lit]::before`
  (WorkflowCut.css), a fixed height, centered.
- RULE: a schedule is shown by hovering the times of ONE mission, in order; never outlines that jump from one thing to another.

**3. "in Everyone is informed about what was done, what is being done, and what remains due ... highlight each section by diming everything else, except for the section we
are highlighting like the open blue button and mission and background and tablet etc..", then, of a first version with the tablet whole and still: "the highlight is good, but
I need the zoomin + highlight!"** Both: the camera goes IN on Closed, then Claimed, then Open (`COL_CAM(c, n)`: a section's tab and its `n` missions fitted, at most 1.5 times;
Closed has four, so about 1.38), and while it is on a section EVERYTHING ELSE IS DIMMED: the backdrop, the tablet's frame and header, the two other sections. Only that
section's blue tab and its missions keep their light.
- `ColumnSpot` (WorkflowCut.jsx; `SPOT`, `.rc-wa-spot`): ONE dark rectangle far wider than the stage with a mask of three soft-edged holes, one a section, measured on the
  picture each frame (the tab and the cards of `.mi-columns > section`); the holes CROSS-FADE (`spot.col` 2 → 1 → 0), they never slide, so no mission is ever half lit. The
  plan: `stateAt().tablet.spot` ({op, col}), `B.cols`, `B.infOut`. Its layer is over the tablet (`.rc-sp-layer[data-rc-layer="spot"] { z-index:8 }`: the device's own z-index
  escapes its layer). A hole stops at the line where the motion look cuts the tablet (`SPOT.cut`).
- The vertical film has the dimming without the camera (its camera never moves).
- RULE: a section of a board is highlighted by ZOOMING IN on it AND dimming everything else; not one without the other.

## Bare white UI is always on a blue backdrop

The user, 2026-12-03: "new rule, if UI shown in video is white, like a mission chip or mission details with no phone border, always show a blue background, but if we have a
tablet with borders, phone with borders, we can show a white background". It is about the motion looks, the only tellings with a pale backdrop (`TONES.pale`, #eef2fb, against
`TONES.blue`; lib/remotion/motionCore.mjs). A white card, an opened mission outside a phone, a ticket, a QR card or a process's missions on the pale had no edge.

| Film | Was on the pale | Now (`tones` in the plan's `motionLook()`) |
|---|---|---|
| Training Innovation | the checklist opened outside his phone, the audit, the test, their lessons' cards | pale for the title and the pile, blue from the pill on, pale for the Knowledge Base's tablet, BLUE from the first title in the middle to the end |
| Certification Tracking | the ticket and the three certificates after the camera's move | pale for the title and the certificates tracked by hand, BLUE from the seal to the closing title, pale for the closing title under the logo |
| Workflow Automation | the mission lifted off the board, the concerns' tickets, the triggered mission, the request, the QR card, the process | pale only while the tablet is alone in the picture (twice), for the megaphone's scene, the day of three people and the closing title; blue for everything else |

- What was drawn for the pale is said again for the blue in components/remotion/MotionLook.css (`.rc-stage.is-motion.is-on-blue ...`): the arrows and lines are white (they were
  purple), a bare section tab gets a white ring, a ticket's board name is white.
- To check a film: shoot it every two seconds and look for anything white with no phone or tablet round it on the pale.
- RULE for every motion look, new ones too: before a bare white piece comes, the backdrop flips to blue (a `tones` key a little before it); it can flip back to the pale only
  when what is in the picture has a border of its own (the tablet, a phone) or is a drawn scene made for the pale.

## Training Innovation: a drawing round each title in the middle

The user, 2026-12-03, with a picture of "In Addition To Being Planned, Training Can Also Be Reactive" alone on the blue: "also in training innovation I would love if you can
some more illustrations to titles like these, like what you did in workflow which was good". THE MOTION LOOK ONLY (layout 'narrator-motion'), as Workflow's `MotionFlow` and
`MotionRise`; the other tellings are unchanged; same words, voice and 232.4 s. Looked at as stills (every 0.4 s of both titles), NOT played in motion or rendered.

| Title | Drawn round it (no words: the title says it) |
|---|---|
| "Training Can Also Be Automated / In Reaction To Events" (96.2 to 99.7 s) | FOUR EVENTS, EACH RAISING A LESSON: two pairs over the title, two under it, the events on the outer sides. An event is a white disc with what happened (an audit's Fail, a wrong answer, an alert, a survey's answer) that lands with two yellow rings going out of it; a line with an arrow's head is drawn out of it; a lesson (Taskmaverick's logo, a blue play square) pops at its end; yellow dots then run along the line. Two pairs as the title is typed, two from "reaction" on |
| "In Addition To Being Planned, / Training Can Also Be Reactive" (156.7 to 160.6 s) | OVER the title, PLANNED: a week of seven days (the two last off), its lessons landing day after day on a steady beat at "planned", a second one on two of the days. UNDER it, REACTIVE: at "reactive" one event lands, bigger, and two lessons are raised at once, one on each side |

- components/remotion/MicroTrainingMotion.jsx `MotionEvents`, `MotionBoth` (+ `EventDisc`, `Raise`, `LessonCard`, `EVENT_PAIRS`, `PLAN_WEEK`, `REACT_AT`; `.rc-wmm-tt-*` in
  MicroTrainingMotion.css); the layers `title-events` and `title-both` in components/remotion/MicroTrainingCut.jsx.
- Their beats: `look.motion.titleArt` ({events: {from, pairs, out, gone}, both: {from, week, plan, each, react, out, gone}}) in `motionLook()`; `wordAt(c, word, or)` is the
  plan second the narrator gets to a word of a title he reads (Workflow's `heard`). A drawing fades with its title's words (`out` = `st.until(c)`).
- Where they stand: the title's two lines are about y 355 to 500, x 280 to 1320, and the captions are under y 830; the drawings keep to y 100 to 290 and y 640 to 800.
- Clips on the Website videos page: `ILLUSTRATIONS['website-micro-training']` (`events`, `both`) and the plan's `illustrations`.
- RULE (it was Workflow's, now said for every motion look): a title alone in the middle gets a drawing of what it says round it, with no words, in the room over and under it.
## The films' voice is Marie

The user, 2026-12-03: "use Marie as the voice for all the videos for now on". Marie is ElevenLabs' "Marie - Young and Optimistic" (a young American woman,
`ijbjxuucMt4vnA0kA9IO`); the user had chosen her for Training Innovation on the page's Voices list the day before. She now says EVERY film. NOT listened to (Claude cannot
hear), nothing rendered; every plan was built again in node with the new audio.

- **ONE place: `FILMS_VOICE` in lib/remotion/filmVoices.mjs** ({id, name, model, settings}: stability 0.4, similarity 0.75, style 0.35, speaker boost: the settings her sample
  and Training Innovation's lines were made with, so every film sounds as that one did). `voiceFor(key)` (lib/remotion/efficiencyVoice.mjs) is: the film's own narrator
  (`FILM_VOICES[key]`, empty now), else `FILMS_VOICE`, else the demos' voice (`VOICE_ID`, a fallback only).
- **Every line generated from now on is hers:** `npm run gen:voice`, the script box, the Titles tab. The page's Voices list still gives ONE film another narrator (Use writes
  an entry in `FILM_VOICES`; the route rewrites the file from `export const FILM_VOICES` on and keeps `FILMS_VOICE`, which stands over it on purpose), and marks Marie as
  the voice in use on every film.
- **Every film's lines were made again.** A line's audio counts only for the voice that says it (`voiceHash`), so a film is silent until its lines are made in the new voice:
  every board's narrator telling and its telling without the narrator, Improved Quality's 'ie', Increased Efficiency's six layouts, the introduction, and Auditing Effectively
  (which had no voice until now). Training Innovation's 56 lines were hers already. 800 lines in all (about 42,000 characters), none refused; every line's words and every pause asked of the voice were found in her audio. With her the website videos are: Certification Tracking 87.6 s in the motion look (it was 79.5 s), 101.1 s with the narrator, 115.2 s plain; Workflow Automation 179.7 s (168.7 s), 207.3 s, 221.0 s; Training Innovation as it was, 232.4 s.
- **Each line made has its words measured** (the maker asks ElevenLabs for the time of every character), so what a film does at a word of its line is now placed in the audio
  in every film; it was an estimate in all but three.
- **The films' lengths changed** with her pace: the voice sets the pace of a film (`story`), and a narrator's scene is played in the time his line takes (`FIT`).
- Not changed: the demos' narration (lib/demoScript.mjs `TTS_VOICE_ID`), the AI demo call's voice, the lessons heard inside a scene (scripts/generate-lesson-audio.mjs).
- **The audio as it was is kept:** exports/voice-backups/2026-12-03-before-marie/ (git-ignored): `public-tts/cuts`, `public-tts/ie`, the two lists of what was made
  (`cutVoiceAudio.mjs`, `efficiencyVoiceAudio.mjs`) and `filmVoices.mjs` / `efficiencyVoice.mjs` as they were. Putting those back gives the old voice back.
- To change the voice of all the films another time: `FILMS_VOICE`, a backup, then `node scripts/generate-voice.mjs` with nothing, with `--layout narrator`, with
  `--layout plain`, with `--video improved-quality-v2 --layout ie`, and with `--video increased-efficiency-v3 --layout <each of story, narrator, flow, straight, storyboard,
  soft>` (about 800 lines, 42,000 characters, 40 minutes). The key cannot read the account's allowance (no `user_read`): a refusal stops the maker, which can be run again.
- The deployed site says what is committed: public/tts/ and the two lists.
## The darkened Open column starts at the board's edge

The user, 2026-12-03, with a picture of Workflow Automation's "Can Indicate Incompetence, Or Inefficiency" (the tablet whole at the left, its Open column darkened, a white
strip left bright between the screen's edge and the column): "dim the part on the left it looks weird". The shade over the Open column (`.rc-colshade`, drawn by `Board` in
components/remotion/EfficiencyRedo.jsx while the plan's `dimAt` is on) began 9 units before the column's cards and so left the board's own left margin bright. It now starts
at the board's left edge (`left: 0`, as wide as the margin and the column). The board is shared with Increased Efficiency's films (Variation 6 on): there the camera is on
Claimed and Closed and the board's left edge is out of the picture, so nothing changes (looked at on stills at 27 s and 32 s). Looked at as stills, NOT played.
## Certification Tracking redone, and both films at Training Innovation's speed

The user, 2026-12-03, with a picture of Certification Tracking's motion look ("Upon Completing The Required Courses": his phone's tab "Open - 0" selected, four closed lessons
listed under it): "redo this, it should show in closed not in open. please redo the whole video to be mooore showing everything good way. also speed in both videos should be like
training innovation". The film was shot second by second before and at every changed moment after, in the motion look, the narrator's telling and the vertical film. Looked at as
stills; NOT played in motion, listened to or rendered. One voice line made (both tellings).

**What was wrong, seen on the frames, and what it is now** (lib/remotion/certTrackingCut.mjs + components/remotion/CertTrackingCut.jsx; every telling):

- **The lessons are completed and end under Closed.** His board comes on Open with the four lessons, running. From "upon completing" each one in turn LEAVES the Open list (it
  slides towards Closed and fades, the list closes up: `LEAVE`, `PostCard`'s `c.leave`), the two counts change, and once Open is empty the Closed tab is the one selected and
  the four are listed there, gray, his, the last one completed on top (`B.closes`, `B.closedTab`). Before, they turned gray where they stood, under "Open - 0".
- **The certificate he is issued is SHOWN** (the film is about certificates and showed one only in its last scenes, small). A STEP line of mine after the script's "A person is
  automatically issued a Certificate ...": **"The Certificate shows who it was issued to, [pause] and when it expires"** (id `card`; it takes the place of the cut step line
  `active`, which only said again that it turns Active). The Status turns Active on the page, outlined, and the product's own certificate card pops over the page at the left
  of his phone, 1.25 times its size (`ISSUED`, `IssuedCard`, `.rc-ct-issued`, the page a little darker under it, `.rc-ct-dim`); "issued to": his name on it, outlined;
  "expires": its Expires. The vertical film: over his phone, in the middle of the stage.
- **His phone is never empty.** In "The Certificate holder is automatically notified ..." it stood empty for six seconds, its tab saying "Open - 1". The renewal IS the
  notification: the phone comes at "automatically" and the Renew CPR Card mission pops on it at "notified"; the next line ("The renewal is posted as a mission on his board")
  outlines its type. A phone drawn by `Swap` can say its own counts (`tabs`, additive: "Open - 0" until the renewal is posted).
- **The three certificates of the last scenes are bigger in the motion look**: 0.7 of the card's size, where they were 0.6 (`CERT_TIGHT.k`, `certBoxOf`); the room over the
  words allows no more.

**The speed.** Measured (`node exports/mt-frames/pace.mjs --lines`): the voice (15.7 letters a second) and the silence between two lines (0.55 s) were already the same in the
three website films. What differed is HOW FAST EACH SCENE'S ACTION IS PLAYED: Training Innovation plays every scene at its own speed (1.00, at most 1.15), Certification Tracking
played seven scenes 1.14 to 1.41 times their speed and Workflow Automation two at 1.23 and 1.26. So "speed like Training Innovation" was read as: **every scene's action at its
own speed, never fast-forwarded.** The cause was the same in both plans: `paceOf(c, min)` floors written for a slower voice (a scene was planned 3.8 s long under a line said in
3.0 s, and a narrator's film plays a scene in the time its line takes, cutCore `FIT`). The floors are now under the lines' lengths, a few waits after an action are shorter, the
renewal's timer runs to red in a second (`RATE` 3600), the upload's Add document is pressed at "credentials", and the renewal is opened as its line starts. Now: Certification
Tracking 1.00 to 1.02, Workflow Automation 1.00 to 1.06. `node exports/mt-frames/own.mjs <board> <cut id> <plan file> <make function> [ids]` prints, for each line, the room its
voice gives, how long its action is in the plan and the beats inside it: **a scene over 1.15 is rushed: shorten its floor, start its action earlier, or give it a step line.**

Lengths: Certification Tracking 92.8 s in the motion look (it was 87.6), 107.3 s with the narrator, 112.2 s plain; Workflow Automation 179.7 s, unchanged.

**RULES from it, every film:** a mission that is completed on a phone's board is shown under CLOSED (it leaves Open, the counts change, the Closed tab is selected): never a
closed card listed under Open; a phone's tabs say what its list shows; a phone is not left empty; what a film is about is shown big as the product's own card when it is named.
## Every certificate of the Certifications page has its chevron

The user, 2026-12-03, with a picture of the page (the blue right chevron on the first row only, dots drawn where the others should be): "add that blue right shevron to all not
just to first one". A row drew its chevron only when it held something (`count > 0`), and the films' rows say a count for the first certificate alone. Every CERTIFICATE row now
has it whatever its count (`CertRow`'s `toggle`, components/sections/CertificationStage.jsx `CertsPage`; the vertical films' card too, components/remotion/CertificationCompact.jsx
`CertsCard`). The count beside a name is still shown only when there is one. It is the page itself, so Certification Tracking, Automated Certification and the section's stage
all have it; a course or an item with nothing in it still has no chevron. Looked at as stills in Certification Tracking (horizontal and vertical) and Automated Certification.

## Certification Tracking: what stands over the page is in the middle

The user, 2026-12-03, with a picture of the film at 0:38 (the opened "Upload CPR Card" mission at the right of the Certifications page): "put this UI in middle for all phones
over dashboard in certification, put them center". Looked at as stills in the motion look, the narrator's telling and the vertical film; not played in motion, listened to or
rendered.

- **`OVER` is the film's own** (lib/remotion/certTrackingCut.mjs): Automated Certification's `OVER` (the same size, 0.84 of the product's phone) with its middle at the picture's,
  `x = (CUT_W - OVER.w) / 2`. His phone, every mission opened from it (`Swap`) and the certificate he is issued (`ISSUED`, cx 800) stand there. Automated Certification's own film
  keeps its phone at the page's right: nobody asked.
- **What a phone in the middle would hide is told another way.** The certificate he is issued pops where his phone stood, the phone going as it comes (`B.lessonsOut`). "The
  Certificate holder is automatically notified to renew the item, prior to its expiration" is told ON THE PAGE: the CPR card's name outlined at "notified", its Notification
  Period at "prior" (`B.itemOn`, `B.notify`, `P.nameCpr`); a phone there would stand on that very cell. His phone comes with the next line, "The renewal is posted as a mission on
  his board" (`B.phone3`), empty for a moment ("Open - 0"), then the Renew CPR Card mission pops on it.
- **A row's outline passes under the phone** and comes out at its other side, up to the page's details panel, which covers the row (`.rc-ct-pageclip`, 1266 px wide; it was cut
  at the phone's middle while the phone stood at the right). The page is darker behind the phone and lighter towards its two sides (`.rc-ct-shade`).
- The arrow from the Notification Period cell to the phone is the vertical film's only (down from its card to the phone under it): in the horizontal film the phone is over the
  page, not beside the cell. The vertical card names an item by itself too (`name-course-<id>`, components/remotion/CertificationCompact.jsx, `named` only).
- A trap met on the way: `st.mark(from, c.until, ...)` written BEFORE `acted(c, ...)` has no end (`c.until` is not known yet) and is never drawn, without an error. A sentence's
  marks go after its `acted`.

## Certification Tracking: a certificate expires with the closest of what it holds

The user, 2026-12-06, a comment at 22.6 s of the motion look, on Ben R's certificate's Expiration Period (it read 365 Days while Course A, open under it, held a 180-day
lesson): "expiration date should show always the lowest number of closest mission in this case 180". Written, NOT played or looked at; the comment is marked done.

- **What holds items shows the LOWEST of their numbers, always**: a course's Validity is the lowest of its lessons', a certificate's Expiration Period the lowest of the items
  it holds at that moment. `lowestOf`, `course` in `lib/remotion/certTrackingCut.mjs` (the days are read from the words, "180 Days"); `stateAt`'s `holds`.
- The film: the certificate reads **180 Days** (Course A's Evacuation Routes) from the start, and **90 Days** once the fire drill's row joins it, the number popping once
  (`live.cert.periodPop`, drawn by `CertsPage` in `components/sections/CertificationStage.jsx`, additive). Course A reads 180 Days (it read 365).
- Course B's lesson is **270 Days** (it was 180), so the four items still read four different dates under "Each item ... a different expiration date": 180, 270, 730, 90.
- The certificate he is issued (scene 7) has the page's number then: Term 180 Days, Expires 03-22-27, 180 days left. In the renewal scene, his Workplace Safety certificate's
  Term is 90 Days. Its Expires still goes from the CPR card's old date to its new one (10-05-26 to 10-05-28), as the script says; by the rule, after the renewal the closest
  item would be the drill (12-22-26): left as it was, to ask.
- Only this film: Automated Certification's page (`COURSES`, Course A 365 Days with a 90-day lesson) is unchanged.

## A mission always has its drop shadow, on every tablet and phone

The user, 2026-12-03, with a picture of Workflow Automation's tablet (Open's missions flat, the two other sections' with a shadow): "when moving missions the drop shadow is
visible but otherwise it's not, I need the dropshadow to always be visible behind missions wether moving or not for all tablets and phones (add it as a rule)". Looked at as
stills on Training Innovation, Certification Tracking, Workflow Automation, Increased Efficiency and Requesting Maintenance; the shadows' values read from the page.

**RULE, every film: a mission has a visible drop shadow at rest, on every tablet board and every phone board; a mission that moves has a deeper one.**

- ONE place for the resting shadow: the end of `components/remotion/CutParts.css` (`.rc-stage .mi-reference.mi-interactive--tablet .mi-tablet-board .chip` and
  `.rc-stage .ph-phone .ph-cards .chip`). `.rc-stage` is the films only: the website's own boards, the demos and the slides are as they were.
- What was wrong: on the product's board drawn by `MotionTablet` only a card with `is-moving` had a real shadow; at rest it was 11 % of one.
- The moving card (`components/remotion/MotionBoard.css` + `.jsx`): the lifted shadow comes and goes with the move (`--rc-air`, a half sine of the move), on top of the resting
  one, so nothing snaps when a mission sets off or lands.
- Increased Efficiency's own cards (`.rc-card`, `components/remotion/EfficiencyCut.css`) rest on the same shadow.
- A new film gets it for free if its board is the product's (`InteractiveMissionBoard`, `PhoneShell`). A film that draws mission cards of its own gives them the same shadow.

## A team at a tablet's left takes the missions, and the board's timers run fast

The user, 2026-12-03, of Training Innovation's "As teams are guided to perform missions on their team boards ..." and Workflow Automation's "The requesting party can monitor
the response time, and track progress until completion": "show timers speeding up for better simulation of missions, also add avatars for both, where the avatar has to grab
mission from the right and move it to next section, and for As teams are guided ... show a team on the left of tablet that keeps going back for next person to move next
mission, each person moving the mission on his right like we had before in: Each person uses their code to claim, and to close missions" in Increased Efficiency. Then, of a
first version where everyone went back to the left after each move while the card kept a small avatar of its own: **"when someone claims a mission he shouldn't appear back
to the left until closed"** and **"the same avatar in name placement should be the one going out of mission chip to move to the right to close it"**. Then, with a picture of
Workflow's request: **"in this scene no need to show the avatar getting back to left side same for the As teams are guided ... scene"**. Looked at as stills in the motion
look, the narrator's telling and the vertical film of both; not played in motion, listened to or rendered.

**RULES, every film with a team on a board:**

1. A person stands at the tablet's LEFT, in front of a row of its board, and takes the mission ON THEIR RIGHT: straight to its right edge, holding it there while the board
   moves it to the next section. Never a diagonal.
2. **Who claims a mission stays on it.** The mission landed, the SAME face goes to the name's place on it and sits there, small. He is not at the left any more.
3. **That same face closes it**: it comes out of the name's place to the mission's right edge, goes with it to Closed, and lets go as it lands: it fades out there. **It is
   not shown getting back to the left** in these two scenes; a scene that needs the person again says `home` on that turn, and he fades in at his seat (never a flight back:
   the user, 2026-11-03). The closed mission says who did it by NAME.
4. **One avatar a person, never two.** While the film's face is with a mission, what the card itself shows of its performer is not seen.
5. While a team works, the board's timers may run fast (a minute a second), so a mission is SEEN being done. It is the one exception to "timers tick in real time", asked
   for these two scenes; everywhere else timers are real.

How it is made:

- `lib/remotion/sectionCore.mjs`: `CREW` (sizes, seats measured on the product's board at 1000 wide: row centre 220 + 116 a row under the frame's top; `go` 0.4 s to the edge,
  `sit` / `out` 0.32 s to and from the name's place, `back` 0.3 s to let go, `rate` 60), `crewAt(t, team, turns, popAt)` (a turn with no `back` is a CLAIM: he stays; the same
  person's next turn is the close and starts from the name's place; `home` on a close: he is seen at his seat again) and `fastClock(real, from, to)` (the board's seconds: real, but `rate` times over a stretch).
- `components/remotion/SectionParts.jsx`: `Crew` (`people`, `board`, `inside` for the vertical film: the column stands on the tablet's left bezel, `op` the team going, `on`
  the faces that are with a mission giving their place to the card's own performer, when a menu is about to dim the board). It measures the tablet's frame and the card each
  frame, so it follows a camera and a gliding card. It hides the card's own avatar (`.chip-performer-avatar`) or name (`.chip-who`) while the film's face is there, and gives
  them back when it goes.
- Nothing in `Crew` moves a mission: the board does (`MotionTablet`), by the plan's clock.
- **Training Innovation** (`lib/remotion/microTrainingCut.mjs`: `TABLET_TEAM`, `TABLET_WORK`, `TABLET_POST`, `B.goes`, `B.claims`, `B.backs`, `B.fast`, `B.teamIn`,
  `B.teamOut`): Anna F, Leo T and Carla M in front of rows 1 to 3, a person a second, Increased Efficiency's Variation 7 turn for turn: Anna F claims the mission on her row, a
  new one is posted on the last row, Leo T claims the one now on his row, Carla M the one now on hers, then Anna F comes out of her mission, takes it to Closed and lets go.
  The closed mission says "Anna F" (`showPerformerName` once closed). The sitting faces give their place to the cards' own as Menu is pressed (`on`).
- **Workflow Automation** (`lib/remotion/workflowCut.mjs`: `REQ_TEAM`, `B.reqFace`, `B.reqGo`, `B.reqClaim`, `B.reqOut`, `B.reqClose`, `B.reqBack`, `B.reqFast`): the camera
  on the request stays a little less (its response time is seen growing fast); Leo T's face pops at the tablet's left in front of the request's row as the camera comes back,
  takes the request to Claimed, sits on it while its execution time runs, comes out, takes it to Closed and lets go. The line's action is at 1.09 of its own speed.
- To look again: `node exports/mt-frames/shots.mjs --board website-micro-training --layout narrator-motion --out exports/mt-frames/<folder> --range 80.3,85.4,0.3 --sheet 6x3`
  and `--board website-workflow ... --range 127.6,131.5,0.3`.

## Training Innovation: the Knowledge Base opens "Company Information"

The user, 2026-12-03, with a picture of the Knowledge Base opened on "Company Culture" ("Our Values, And How We Work Together", a photo of people round a table): "change
company culture to a better mission that show company information in a better way, use gpt chrome for also generating an image that can match the mission u will generate".
The CEO had stopped on the same item the day before ("When you talk about company information ... let's maybe put some kind of ...", left open). Looked at as stills in the
motion look and the vertical film; not played.

- The item is **Company Information**, the narrator's own words ("they can quickly access company information"), and what anyone looks up at work: its title is "Opening
  Hours, Contacts And Policies" (`KB.items[1]`, `KB.companyTitle`, lib/remotion/microTrainingCut.mjs).
- Its picture is a photograph made with ChatGPT in the user's Chrome: that very notice, framed on a wall, a man reading it from the left. The words are the poster's own
  ("COMPANY INFORMATION"; Opening Hours, Who To Contact, Our Policies, each with its lines); nothing is drawn over it. `public/storyboard-art/mt-company-info.jpg`,
  1536 x 1024, copied to the videos project's public/storyboard-art/. The prompt asked for the exact words, "a real photo of a real place: no logos, no brand names, no
  drawn overlays, no user interface, no watermark".
- **The cursor presses a Knowledge Base card near its right end** (`KB_PRESS` {x 0.86, y 0.5}; `clickAt` takes an `anchor`): the hand stays where it pressed while the item
  is open, and in the card's middle it stood on the item's title (it did on "Our Values, And How We Work Together" too). Both cards, the company item and the training.
- A single still of the training's video can come out black (the video is not loaded yet on the first frame shot); shoot a range to see it.

## Auditing Effectively redone, and its motion look

The user, 2026-12-04, with "Website Narration (November 25, 2026) (3).docx": "work on Auditing Effectively now on same style, following same rules, do motion design graphics,
and also follow ceo's notes". The fourth website video (`website-auditing`, `AE-Cut`, lib/remotion/auditingWebCut.mjs + components/remotion/AuditingWebCut.jsx) had been
written on 2026-11-30, never looked at, and disabled the same evening. It was brought to the standard of the three others: shot as stills and fixed scene by scene, the CEO's
rules of 2026-12-02 and 2026-12-03 carried into it, and given a motion look of its own (Variation 5, it plays). **Looked at as stills** in the narrator's telling, the
vertical film and the motion look (whole film on contact sheets, every changeover between two lines at 0.5 s steps, every yellow outline up close); **not played in motion,
listened to or rendered.** The top of the plan says, scene by scene, whose way each scene is.

### The script, and the step lines that went

- The docx's section "Auditing Effectively" is the plan's `NARRATION`, word for word (checked again against the new file): no script line was changed.
- **Three of my four step lines are out of every telling** (`STEP_LINES = {reopen: false, eastOpen: false, southOpen: false}`): each said again what `openAudit` had said
  ("an audit can be sent to a phone, as a mission") only to open one more audit (the CEO: "say a thing once"). The audit concerned is **already open as the script's next
  line starts, its type outlined on its header** ("start where the point is"). `true` gives a line and its scene back; its voice is kept. `openAudit` stays: it is where a
  mission is introduced (card on the board, type outlined, pressed).
- 26 lines are said. Voices: every line exists in Marie's voice with its words measured; nothing was made for this job.

### The scenes, to the rules (every telling)

- **Geofencing** (no old film has it): the badge on the mission's header says "Locating…", then turns green, "On site"; the proofs get their location stamps.
- **A proof's video is the film's own** (`proof.node`, components/sections/parts.jsx, additive: a `CutVideo` played by the film's clock, a poster picture under it), so a
  render shows the right frame and a still is never a black box.
- **The East Building Audit never scrolls** (`EAST_FIT`, `PanelScroll`'s `{fit: true}`): the whole audit is on one page, and its three steps done **fold away** as its
  training opens (`fold`, LearningStage `Work`), Training Innovation's checklist.
- **The CEO's order at the failure**: Fail, then its photograph, then what it raises. **One card, many people**: ONE "Clear Exit Routes" lesson level with the Fail, a
  straight arrow, the three responsible coming out under it (Carla M, Leo T, Anna F: `SOUTH_TEAM`); the written warning the same.
- **No words over what the picture already says**: the follow-up audit's date is outlined and the "Scheduled" tag over it is gone; the grace period keeps its tag.
- **The camera gets there with the thing it goes to**: it went down the tree with the first word of "A failed Audit can also send written warnings ..." and the picture
  stood empty for a second, until "written"; now `B.camDown = B.warn - M * 0.7` (the warning pops as the camera arrives; the tree stays while "a failed audit" is said).
- **Each scene's action at its own speed**: `node exports/mt-frames/pace.mjs --lines` (the film is in its list now) said 1.16 for `trainings` (the faces); the last face
  comes 0.2 s earlier: fastest 1.07.

### The motion look (Variation 5, look `remotion-narrator-motion`, layout 'narrator-motion')

The narrator's film, the same words and voice, told the way Training Innovation's Variation 7 and Workflow Automation's Variation 5 are (`MOTION_LAYOUT`, `MOTION_WORDS`,
`MOTION_EM`, `motionScenes()`, `motionLook()` in the plan; `TIGHT`): **146.3 s** (163.9 s with the narrator's band). Variations 2 to 4 are untouched.

- **Four drawn scenes of its own**, components/remotion/AuditingWebMotion.jsx + `.css` (`.rc-aem-*`), each a clip in `ILLUSTRATIONS['website-auditing']`:
  - `MotionMissed` (round the opening title, **no words**): five audits over the title, a line of time under it with a due mark each, "now" going along it; some are
    FORGOTTEN (they fade to a dashed ghost), the others IGNORED (a red bell rings on them);
  - `MotionOnTime` (line 2, which every other telling types as a title): audits fly out of a blue disc, each checked green on its day, a ring closes round the disc, the
    standards' five stars; the camera goes INTO the disc (`HUB`), whose blue is the next backdrop;
  - `MotionGeofence` (the two geofencing lines): **a map at the opened mission's right**: the North Building's fence, Ben R's pin walking in (the fence turns green as the
    badge says "On site"), his photo and video flying to the right building and getting a green pin, the wrong building tried and refused (a red cross);
  - `MotionCalendar` (the follow-up and its grace period): a two-week calendar at the tree's right: the corrective mission's day checked, the follow-up audit's mark
    (Taskmaverick's logo) on the 30th, then gliding to Oct 3, the grace days lit.
- **The camera** (`cams`): a slow push through every scene; in on the Usage Report's Group-by menu, then on its date range; in on the ticket alone after the pan; in on
  the History's opened rows. The two web pages (Usage Report, History) are **windows** that rise tilted and are pushed in to the picture's edges before their first outline.
- **Backdrops** (`tones`): pale for the title and the drawn on-time scene, **blue from the disc on** (every bare white card and opened mission is on blue), pale behind the
  Knowledge Base's bordered tablet, blue again, pale for the closing title under the logo.
- **Key words** are excerpts of the narrator's own line, the part that matters bold; a line with two parts shows the second as he gets to it (`steps`). Beside a phone or
  a mission they are at its right; while the map or the tree's cards are at the right they stand **down right** (`downRight()`).
- **Words wait under what is still there** (new, components/remotion/MotionLook.jsx `MotionKey`): a film's `besideAt` can answer `{bottom, y, p}` and the key words go up
  from down right to the middle (Reactive Training's `riseAt`, now in the motion look too). "The Ticket recipient can review ..." is typed down right while the camera pans
  and the ticket is still at the right, then goes up to the middle once the pan has cleared the room (`review.beside.riseAt`). They were typed across the ticket.
- Registered as the two others: lib/remotion/cuts.mjs `layouts`, cutTitles `VOICED_BOARDS`, the look's `boards` (lib/storyboardVariations.mjs), `ILLUSTRATIONS`, `v5` in
  content/storyboard/website-auditing.json (it plays), the videos project (`AE-Cut-Narrator-Motion`, `-Captions`; `npm run render:ae-cut-narrator-motion`,
  `render:ae-cut-narrator-motion-captions`).

### On the page, and what is left

- **The film is on the Website videos page again** (`off: true` taken out of lib/storyboardWebsiteVideos.mjs).
- **The landing page's Auditing section still plays Dynamic Auditing's film** (lib/chapters.js, not changed): put `website-auditing` there once the film has been watched.
- Accepted as they are, seen on the stills: for about 0.4 s the typed words overlap a window that is still rising (Workflow Automation's does the same); the vertical
  film shows the Usage Report on a small desktop monitor (as written on 2026-11-30, no card of its own).

### To look again

- `node exports/mt-frames/shots.mjs --board website-auditing --layout narrator-motion --out exports/mt-frames/<folder> --range 0,146,2.5 --sheet 4x3` (`--layout narrator`,
  `--mobile`); the changeovers: `--times 14.5,15,15.5,16,28.7,29.2,39.5,40,40.5,57,57.5,58,73.9,74.3,74.7,75.5,88,88.5,89,93.3,93.8,100,100.5,112.5,113,123.2,124.3,124.8,141.5,142`.
- The outlines up close: `--eval exports/mt-frames/marks-eval.js > <folder>/marks.txt`, then `node exports/mt-frames/mark-crops.mjs <folder>`.
- With no site running, `exports/mt-frames/rshots.mjs` (the render project's renderer) draws stills too, **without** outlines, tags, column marks or the cursor (what a
  film measures on the picture): layout only.
- A patch script must never match on a Windows path typed with backslashes (the count comes back 0): match on a part without them.

## Auditing Effectively: the cursor's glitches and the six comments of 2026-12-04

The user, 2026-12-04, with three pictures of the product (the report's STATEMENTS table, the date picker twice): "there is a lot of times where I see that the cursor is
glitching out, like here: *Photos And Videos* Can Be Collected it was going then it glitches weirdly for like 2 frames. also ... the video started glitching out. I wrote
out some comments on all times I felt a glitch. read comments and fix accordangly." Six pins on the motion look (Variation 5), all marked done. Looked at as stills in the
motion look, the narrator's telling and the vertical film, and the cursor read FRAME BY FRAME (below); not played in motion, listened to or rendered. No script line, no
voice and no length changed (146.3 s; fastest action x1.07).

### The cursor, every film (lib/remotion/cutCore.mjs `cursorPlan`, components/remotion/CutParts.jsx `Cursor`)

Four faults, found by drawing every frame once and in order and reading where the hand is on each (`cursor-scan.mjs`, `cursor-read.mjs`):

- **Where the hand comes in from is the PLAN's, never measured** (motion looks). It came in from the key words that are on the screen, and those change while it is on
  its way (a sentence's words go, nothing for a few frames, the next ones come word by word): its starting point jumped, and the hand with it, for two or three frames.
  An entry spot now says when the hand gets to what it goes to (`{entry: true, at}`) and `keyWordsAt(cut, at, captions)` (components/remotion/MotionLook.jsx) gives where
  that sentence's key words stand from the plan alone; `Cursor` puts it in the stage's px through the camera.
- **The hand never vanishes because what it pressed is gone.** A button replaced by what it asked for ("Add photo" by the photo) was no longer found 0.3 s after its
  click: the hand was hidden at once, in the middle of its rest, and its next move began ON its target with no trip. `Cursor` keeps where each spot was last measured
  (`seen`, by `kind|target`, with the film's second) and a spot that is not found is where it was for `HAND_REST` (3 s of the film, never from another moment of it).
- **A stop can have its own move length**: `click(from, target, anchor, go)`, `hover(from, target, anchor, go)` (`go`: default `CURSOR.go`). A 30 px hop inside one
  small thing (a calendar's days, a menu's lines) at the one speed looked held back, and three of them did not fit a sentence. In a plan: `hopAt(at, target)` (a click
  after a hop of `HOP`, 0.45 s) and `overAt(at, target, go)` (the fingertip ON something at `at`, nothing pressed).
- **A click is never under a window or off the picture.** A mission's page is scrolled by keys (`scrollMix`), and the scroll is CLAMPED to the page's end
  (`y = min(content - window, place)`): a place past the end is not held, and the page jumps the moment its end moves (something is added). Two clicks landed under the
  mission's window (Add video, the hazard's Yes). `MissionPanel`'s places can now be NUMBERS (px down the page, components/sections/parts.jsx `place`), and this film
  says the places that are valid at each moment (`NORTH_Y`, `NORTH_SCROLL`): **the page goes up WITH what is added, the hand goes after.** `north-eval.js` prints the
  page's heights and scroll on a still.

RULE: when the user says the cursor glitches, do not look at stills: scan every frame (`cursor-scan.mjs`) and read it (`cursor-read.mjs`: turn-backs, spikes, stretches
off the picture, the stretches the hand is seen); a hand that is seen and whose target is not in the picture is a fault of the scene, not of the cursor.

### The six comments

1. *27.97 s, "glitched video, like zoom in and stop video in last frame with a blue play button"* and 6. *67.03 s, "weirdly glitches, do not play it, just show a red
   record button, then it becomes a play button as a vidoe"*: **a video proof is a PICTURE, never a playing clip.** `Shot({src, push, play})` (AuditingWebCut.jsx,
   `.rc-ae-shot*`): Remotion's `<Img>`, pushed in slowly while it records (scale `1 + 0.16 * push`) in a camera's VIEWFINDER (see "The viewfinder" below; it was a round record button at first); attached, the
   picture is held and the button is the blue play button (`.is-play`). It is given to the product's `Proof` as its `node`; no REC badge over a film's own picture.
2. *45.53 s, "weird outline, outline the whole thing vertically"*: one outline round the WHOLE first run, its row, its statements and its pictures
   (`P.web('run-0')`; the run is one `<div className="rc-ae-run" data-iq-target="run-<i>">`). It was a row's outline starting three quarters across.
3. *50.13 s, "hover with cursor over, person, mission then checkpoint ... checkpoint is not part of group by ... show mission, person, unit, team"*: the report is
   **grouped by MISSION** (`REPORT`: groups Mission, Person, Unit, Team); the film's own rows are under Live Oversight's page (`ReportRuns`: the mission, each time it
   was performed, the first opened on the product's **STATEMENTS table**, `Statements`, drawn from the user's picture: Statement, Divider, Response, Question Type,
   Responded At, Ticket Title, Ticket Status). Nothing is outlined: the cursor HOVERS Person at "performer", Mission at "mission", leaves the menu, which closes, and is
   on a statement at "checkpoint"; what it is on is lit as a hovered thing is (the state's `lit`, the component's `Lit`, `[data-ae-lit]`).
4. *53.3 s, "show the date open up, I attached the date ui"*: **the product's calendar** opens under the dates (`CALENDAR`, `Calendar`, `.rc-ae-cal*`; `UsageReport`'s
   new `picker` prop): a first day, a last day, Apply pressed; the dates and every row's dates become that week's (`weekOf`).
5. *63.93 s, "do not show this image, just the blue title is enough"*: in the audit opened again, the two proofs attached before are only their blue file lines
   (`Proof`'s `bare`, `.iq2-m-proof.is-bare`).

Measured on the pictures, not eyeballed: the statements table (a tree row is 36 px there and 42 here, x1.167: header 49 px, rows 62, the line #646464, the opened row
#fee3c5, the columns in the picture's proportions) and the calendar (its dates are 251 px wide there and 218 here, x0.87: the card 274 x 325, cells 32 x 24.5, the range
#caeeff, its ends #1271b7, Apply and Close 66 x 32).

### The viewfinder (the user, 2026-12-05)

Of the red record button in the middle of the picture, with a picture of what was meant: "when I said record red circle I meant like this, but of course 16:9 not
rectangle", then "but of course improve it". The picture: red corner brackets, a red cross in the middle, a red disc at the bottom in the middle.

- `Shot({src, push, play, rec})` (components/remotion/AuditingWebCut.jsx; `VF` = {disc 34, play 50, discY 80}): `.rc-ae-vf` holds four brackets (24 px, a 4 px line, a
  round corner, 10 px in from the edge) and the cross (30 px, 3.5 px), all `#ff2323` with one soft shadow; `.rc-ae-shotbtn` is ONE 50 px thing drawn 0.68 of its size
  while it is the record disc.
- Improved: the brackets come in a little wide and settle in 0.3 s, as a camera that focuses (`rec`: REAL seconds since it began, the plan's `filmShot.rec` /
  `issueShot.rec`); a soft ring beats out of the disc once a second; attached (`play`, `SHOT_PLAY` 0.45 s), the brackets and the cross go and THE DISC GLIDES UP TO THE
  MIDDLE AND BECOMES THE BLUE PLAY BUTTON.
- "Improve it" was read as: the user's elements and proportions, with polish; no new element (no REC text, no timecode: a recording lasts 1.5 s).

### Timers run fast where a time is captured (RULE, every film; the user, 2026-12-05)

Of "Response times and resolution durations are constantly tracked and measured": "here speed up the timer to show better resolution times, add it to vault and memory
to always speed up the timers when we show that the time is captured". The ticket was claimed and closed in real seconds: a resolution of "00:00:02".

- **RULE: where a scene shows that a time is CAPTURED (a response time, a resolution duration, an execution time that is tracked or measured), its timers run fast**,
  from the moment the time is pointed at until the mission closes, so the time captured reads as a real duration, in minutes. Everywhere else a timer is a real second a
  second (CLAUDE.md, "Timer names & rules").
- Here: `TRACK_RATE` 240 (lib/remotion/auditingWebCut.mjs), `fastClock((a, b) => told.since(a, b), B.respOn, B.closeT, TRACK_RATE)` of lib/remotion/sectionCore.mjs in
  `chainAt`: the ticket's Timer reads 00:04:28 when Dan K claims it, its execution time 00:07:53 when he closes it (motion look; 00:05:41 and 00:07:53 with the
  narrator's wait). The seconds are still REAL seconds counted more times: a scene played faster or slower by `FIT` changes nothing.
- The rate is chosen for the stretch on screen (1 to 3 s): minutes that make sense for the mission. Training Innovation's and Workflow Automation's team scenes keep
  their minute a second (`CREW.rate`).
- NOT changed that day: the other films' scenes about a measured time (Increased Efficiency's execution duration, Dynamic Auditing's and Requesting Maintenance's
  response times, Workflow Automation's short and long executions).

### The hazard's pictures (the user, 2026-12-05)

"can you please generate new images for the missions evidences like are they any safety hazards to be more specific, and general to all industries, and generate the new
pictures using chatgpt in chrome". The hazard's proof was Dynamic Auditing's kitchen fridge with a damaged hinge.

- **RULE: a mission's evidence picture shows exactly what its question asks, and fits any industry** (an office corridor, a wall, a stairway; never a kitchen or one
  trade's equipment); a realistic photograph, nothing drawn on it.
- The hazard: a damaged wall outlet in an office corridor, its cover cracked and hanging, bare copper wires, a burn on the wall. Three photographs of it made in ONE
  ChatGPT chat in the user's Chrome (the corridor, the outlet, its wires): public/storyboard-art/ae-hazard-wide.jpg, -medium.jpg, -close.jpg (1672 x 941).
  `NORTH.issue.poster` = ae-hazard.jpg (the middle one, 1280 x 720); `NORTH.issue.src` = ae-hazard.mp4, 6.2 s, the three pushed in and cross-faded
  (`node scripts/make-hazard-clip.mjs <ffmpeg>`: frames by sharp, the file by ffmpeg; the corridor is only 1.4 s since the recipient watches about two seconds); both
  copied to the render project's public/storyboard-art/. The ticket's evidence is "Exposed wiring" (`ALERT.evidence`, `.poster`, `.clip`); `TicketPanel`
  (components/sections/MaintenanceStage.jsx) takes `d.poster` / `d.clip` (additive: the hinge for every other film).
- The close-up came with another country's socket: it is cropped to the wires and the burn (`box` in the script).
- To get a ChatGPT picture at full size with no download: an overlay holding it at naturalWidth / devicePixelRatio CSS px, `zoom` its two halves with `save_to_disk`
  and NO `scale`, stitch them where the overlap matches.
- NOT redone: the Usage Report's gallery (Live Oversight's photographs of a storage room in a warehouse) and the phone's Business Proofs (extinguisher, alarm, exit
  sign, shelves).

### What is shared, and additive

- components/sections/parts.jsx: `Proof`'s `bare`; no REC badge when the proof has a `node`; `MissionPanel`'s places as numbers.
- components/UsageReport.jsx: `Icon`, `Toggle` (`closed`), `Media` exported; `picker` (what opens under the dates).
- lib/remotion/cutCore.mjs: a stop's own `go`; an entry spot's `at`. components/remotion/CutParts.jsx: `HAND_REST`, `seen`. components/remotion/MotionLook.jsx:
  `keyWordsAt`.

### The tools (exports/mt-frames/, the site running)

- `node exports/mt-frames/cursor-scan.mjs --board <board> --layout <layout> --out <folder> [--from s --to s]`: every frame drawn once, in order, as the Player draws
  them; where the hand is on each, in `<folder>/cursor.json`. A whole film takes minutes: run it in the background.
- `node exports/mt-frames/cursor-read.mjs <folder> [--trips] [--dump from,to]`: the turn-backs (the two-frame wobble), the spikes, the stretches off the picture; with
  `--trips` each stretch the hand is seen, from where to where; `--dump` every frame of a stretch.
- `node exports/mt-frames/beats.mjs <board> <layout> [names]`: a film's beats in REAL seconds, in any telling.
- `--eval exports/mt-frames/north-eval.js` with `shots.mjs`: the audit page's heights and its scroll on each still.

## Workflow Automation ends on "... by reducing downtime between tasks"

The user, 2026-12-05: "stop at Constantly engaging teams increases efficiency, by reducing downtime between tasks in workflow vidoe". Looked at as stills at the film's
end in the motion look, the narrator's telling and the vertical film; not played in motion, listened to or rendered. No voice made.

- `CLOSING = false` (lib/remotion/workflowCut.mjs, exported, beside `END_HOLD` 1.2): the closing title, "Quality also improves, when teams are trained and guided to
  perform with precision" (`conclusion`), is not said or typed. The film ends on scene 33: the day of three people stays to the last frame, its words on it, `END_HOLD`
  s after its action has ended (`engaging.stays`, `engaging.tail`, `B.total = st.until(engaging) - 0.05`, `B.artOut` out of reach). True gives the title back: its
  words, its saved retypings, its voice and its code are kept.
- Every telling: 175.1 s in the motion look (it was about 180 s), 202.1 s with the narrator; 32 lines.
- The same way as Training Innovation, which ends on "... to negotiate lower insurance rates" since the CEO's review of 2026-12-03.
- The drawn scenes' clips on the page end with the film (`illustrations`: `Math.min(B.artOut + TR, B.total)`).

Also that day, Auditing Effectively: "The Ticket recipient can review the recorded issue, to prepare an informed response" was retyped on the page without its two pauses
and its voice made again (4.94 s, it was 6.95 s; the film is 144.3 s). Its scene was then played 1.16 times faster: the recording is watched 1.9 s (it was 2.2 s) and
the scene is at x1.09.

## The cursor scanned on the four website films, and Training Innovation's swipe before the quiz is retaken (2026-12-05)

After Auditing Effectively's cursor was fixed (the section above), the same scan was run on every frame of the three other website films in their motion look
(`cursor-scan.mjs` + `cursor-read.mjs`): **Auditing Effectively, Certification Tracking and Workflow Automation scan clean; Training Innovation had ONE jump**, at about
151.5 s: the hand went from the swipe's start to its end in one frame, then on to the quiz's first statement.

- The cause was the plan's timing, not the shared cursor: after the second swipe up to the quiz (`swipeOn(B.flip2, ...)`), the retake's first tick landed at
  `B.flip2 + TURN + 0.1`, so its trip (0.88 s before the click) set off 0.08 s BEFORE the swipe's drag began: the swipe was never played.
- Fixed in lib/remotion/microTrainingCut.mjs: the first tick after a swipe sets off once the swipe is done (`B.flip2 + M + ...`; the first quiz too:
  `Math.max(quizIn, M)`), and the retake's moves inside the quiz are SHORT (`SHORT_GO` 0.45 s, `nearAt`: a stop's own `go`), so the scene keeps its seconds
  (its action x1.09, it was x1.11; the film is still 232.4 s in the motion look, 253.0 s with the narrator).
- **RULE, every film: a click that follows a swipe is planned no earlier than the swipe's start + `M` (its drag) + the click's own trip.** A plan that says
  `swipe(...)` then `clickAt(...)` checks it; `cur-at.mjs` (the plan's cursor as data) shows "from swipe ... to click" only once the swipe's press has been seen.
- Checked as data (`cur-at.mjs`: the swipe's press is played from 151.6 to 152.2 s, then the trip), then SEEN ON STILLS WITH THE CURSOR DRAWN (`mshots.mjs`, below; twelve
  stills from 151.2 to 154.3 s: the hand swipes up from the middle of the screen while the lesson slides to the quiz, ticks statement 1 at 152.8, statement 3 at 153.4,
  presses Submit & Close at 153.9 to 154.3). Not scanned again on every frame (the dev server had stopped answering), not played.

## Website videos: Risk Prevention, Break Automation, Monitoring Live, Knowledge Continuity (2026-12-05)

The user, with `Website Narration (November 25, 2026) (4).docx`: "do all the videos from Risk Prevention to Knowledge Continuity, and put them in website". Then, while
the four were being built in every telling (motion look, narrator's band film, plain film, vertical film) and I reported on the vertical ones:
**"u know that I need only one style (the motion design style we did lately only!!)"**.

**RULE from it, every website film from now on: ONE STYLE, THE MOTION LOOK.** A new film is built, shot, fixed and reported in its motion look only (layout
'narrator-motion'). Its board has ONE variation, "Motion look", which plays. No narrator / plain / vertical variation is added, no plain voice is made (the motion look
says the narrator's lines: `--layout narrator`), no builder is briefed to lay out the vertical film, and no status note talks about another telling. What the other
tellings need may stay in the code when it comes for free, but it must cost no time. (My reading: this is for films made from now on; the older films' variations,
which carry the user's comments, stay unless the user says otherwise.)

### The four films

| film | board | cut id | plan (lib/remotion/) | component (components/remotion/) | classes | sentences | motion look |
|---|---|---|---|---|---|---|---|
| Risk Prevention | `website-risk` | `RP-Cut` | riskWebCut.mjs (`makeRiskWebCut`) | RiskWebCut.jsx, RiskWebMotion.jsx, RiskWebRecordsCard.jsx | `.rc-rp-*`, `.rc-rpm-*` | 14 | 86.5 s |
| Break Automation | `website-break` | `BA-Cut` | breakWebCut.mjs (`makeBreakWebCut`) | BreakWebCut.jsx, BreakWebMotion.jsx | `.rc-ba-*`, `.rc-bam-*` | 8 | 44.5 s |
| Monitoring Live | `website-monitoring` | `ML-Cut` | monitoringWebCut.mjs (`makeMonitoringWebCut`) | MonitoringWebCut.jsx, MonitoringWebMotion.jsx | `.rc-ml-*`, `.rc-mlm-*` | 13 | 98.2 s |
| Knowledge Continuity | `website-knowledge` | `KC-Cut` | knowledgeWebCut.mjs (`makeKnowledgeWebCut`) | KnowledgeWebCut.jsx, KnowledgeWebMotion.jsx | `.rc-kc-*`, `.rc-kcm-*` | 13 | 84.6 s |

- **The words are the narration's sections, word for word** (`NARRATION` in each plan; the first line is the opening title, the last the closing title). No STEP line was
  needed in any of the four. Monitoring Live's long list ("They can retrieve extensive reports ... and resolution provided") is two sentences, `reports` and `records`, cut
  where the document's own sentence ends. The key words on the screen are excerpts of the lines being said (`MOTION_WORDS`).
- **Every scene is an old film's way, with its pieces**; the head of each plan says whose (the team board and its straight-line claims: Increased Efficiency / Workflow
  Automation; a section lit by zooming in and dimming the rest: `ColumnSpot`; a survey whose answer raises a ticket, the ticket's escalation, its resolution step by step:
  Risk & Liability and Exception Management; the Overview's boards as whole columns in steps, History, the Usage Report's levels: Live Oversight and Auditing
  Effectively; the library, the mission builder, the marketplace, the Knowledge Base on the tablet: Standardizing Enterprise, Powering Franchising, Improved Quality).
- **Built by four parallel builders, one a film**, each owning only its film's files, from one brief (the rules of CLAUDE.md that apply, the registration left to me), then
  a second pass each from my look at their stills. Shared files they touched: `export` before `function Shot` in components/remotion/AuditingWebCut.jsx (Risk Prevention
  uses the viewfinder), `{s.after ?? null}` after the survey's `<Statements/>` in components/sections/RiskStage.jsx `Report` (additive).

### Each film

- **Risk Prevention.** One thread: Ben R's Discrimination Survey. The title's HR risks, then the risks detected early (pills round a clock); Taskmaverick scanning (a survey,
  then surveys, an audit and a checklist round the logo); the survey assigned to four people every month; his "Yes" raising a Discrimination Alert under Human Resources;
  the ticket's timer running into an Escalation Alert under Senior Management (its timer runs fast: a time is being captured); the ticket opened and resolved step by step
  by Dan K, interview notes typed, a photo and a video statement collected (the viewfinder, then the blue play button); the HR Survey Records report, the record opened;
  the records month after month with Liability and Insurance Costs going down; a false accusation struck by the records; each person's HR training history in the report;
  HR Training and HR Risk Detection joined by a shield, the team under it; the closing title. The two evidence photographs were made with ChatGPT in the user's Chrome
  (the image API has no credits): public/storyboard-art/rp-statement.jpg, rp-evidence-note.jpg (jobs `rp-statement`, `rp-evidence-note` in scripts/generate-images.mjs;
  copies in the render project).
- **Break Automation.** The team's board on the tablet. Break missions ("Lunch Break - <person>": mine) are posted by themselves from a WORK SCHEDULE card beside the
  tablet (each person's shift, break time and state; "On break 1 / 2"; the staffing level); a second person takes a break, a third is held ("Limit reached"); "who is on
  break / returning / going next" is Claimed, Closed, Open, each lit by zooming in and dimming the rest; the schedule's states change as people come back. **The Work
  Schedule card and the "Limit reached" pill are drawn for the film: they are not screens of the product** (the narration says breaks are posted "based on their work
  schedule" and that "a limited number of people can take breaks simultaneously"; how the product shows it was not given).
- **Monitoring Live.** The web app's Overview, edge to edge as a window: the Team Board (actions: what, who, how long), the Personal Board (trainings), the HR Survey
  Records report (risks, by who), the Break Board (taken, pending, completed), History (durations, the camera in), the Usage Report opened level by level (location, team,
  person, mission, then a record: its answers, its photos and video, its training, its ticket and resolution). Then three drawn scenes: what the detail is valuable for
  (six cards ticked as they are said), the old way (people interrupted for a report), and the tablet's board with a live dashboard beside it that writes itself as the team
  claims and closes; the closing title. Columns are outlined whole, **in the order the words say them** (taken, pending, completed = Claimed, Open, Closed), not strictly
  left to right. "Ai models" (as the document writes it) is sent to the voice as "AI" (`SAY_AS`, lib/remotion/efficiencyVoice.mjs).
- **Knowledge Continuity.** One piece of knowledge all the way, the store's Opening Checklist. Tribal knowledge round the title; heads, binders and loose notes going into
  Taskmaverick and out to the team; the Organization Library; "strategy built, experience learned, knowledge acquired" becoming missions of every kind; the Knowledge Base
  on the tablet; the mission assigned from the library to people and teams; edited once in the library, every copy updated; a marketplace (Summit Ops Consulting) whose
  clients import the checklist; edited in the marketplace, every client updated; the marketplace made public, monthly revenue counting up; the mechanism's title; the
  closing title. **The names (Summit Ops Consulting, Harbor Hardware, Northside Books, Main Street Store) and the revenue's numbers are mine.**

### Where they are registered (I did it once, for the four: scratchpad `register_web4.py`)

lib/remotion/cuts.mjs (`layouts`: the narrator's, 'narrator-motion'), components/remotion/index.js, components/Storyboard.jsx (the stylesheets),
lib/remotion/cutTitles.mjs `VOICED_BOARDS`, lib/storyboardVariations.mjs (the looks' `boards`), lib/storyboardWebsiteVideos.mjs `GROUPS`, components/landingFilmLoaders.js,
lib/storyboardIllustrations.mjs (their drawn scenes as clips: four, four, five and five), the render project (`src/rpcut`, `bacut`, `mlcut`, `kccut`, Root.tsx,
package.json: `npm run render:rp-cut-narrator-motion`, `render:ba-cut-narrator-motion`, `render:ml-cut-narrator-motion`, `render:kc-cut-narrator-motion`, `-captions`).

- **On the Website videos page** each board has ONE variation, "Motion look" (v5, it plays). The Remotion cut, Narrator and Mobile variations I had added first were
  deleted at the user's word (no comment was on them). The narrator's, plain and vertical tellings are still in the code and in the render project, built before that
  word: they were not finished or checked to the end, and are not to be worked on.
- **On the landing page** (lib/chapters.js) the sections Risk, Break, Monitoring and Knowledge play these films (they played Risk & Liability's, Meal & Rest Breaks',
  Live Oversight's and Standardizing Enterprise's); `heroTitle` is each film's own title. Seven sections now play their own film; Auditing still plays Dynamic
  Auditing's (its own film is made; the user has not said to put it there).
- **Voices**: Marie's, every narrator line of the four made and measured (and the plain telling's lines, made before the user's word; nothing reads them now).

### Looking at a film with no site running: `exports/mt-frames/mshots.mjs`

The user's dev server was down the whole time (later another program answered on port 3000), and no dev server is ever started by Claude. `rshots.mjs` draws a still
once, before the picture is laid out, so what a film places after measuring is missing: yellow outlines, tags, dashboard column marks, the cursor. **`mshots.mjs` draws
them**: it bundles ONE film alone through an entry written for it whose compositions draw the film again four times before the still is taken (`Again`: `delayRender`,
four renders 60 ms apart, `continueRender`; the idea is Knowledge Continuity's builder's).

```
cd D:/Documents/Saas/videos
node "D:/Documents/Saas/Taskmaverick/Website 2/exports/mt-frames/mshots.mjs" --film kccut --comp KC-Cut-Narrator-Motion --out exports/mt-frames/kc-x --range 0,84,2 --sheet 4x3 --scale 0.5
```

`--film`: the film's folder in the render project's src/ (cutPlan.js + its component); `--comp`: `<ID>`, `<ID>-Narrator`, `<ID>-Narrator-Mobile`, `<ID>-Narrator-Motion`;
`--times a,b,c`. The stills land in the site's exports/mt-frames/<folder>. **It is not a frame scan**: each still is drawn alone, so what a film remembers from the frame
before (where the hand rests, the vertical film's camera) starts fresh; a cursor "glitch" still needs `cursor-scan.mjs` and the site. A builder working beside others
bundles its own film alone for the same reason (a shared bundle fails while a neighbour's file is half-written).

### What was looked at, and what was not

- Each film's motion look from end to end as stills WITH outlines, column marks and the cursor (`mshots.mjs`, every 1.8 to 2.5 s), and one changeover of the key words
  every tenth of a second (the old words and the new overlap for about 0.2 s: the motion look's own tight pace). The four read right from end to end. Bare white UI is
  on the blue in all four (Risk Prevention's record cards and its shield scene were moved from the pale to the blue for it); the pale is behind the titles, each film's
  scene 2 and Monitoring Live's "old way", drawn for it.
- NOT played in motion, NOT listened to, NOT rendered. The cursor was NOT scanned on every frame (that needs the site). `npm run build` was not run. Nothing is committed.
- Known, left as they are: Break Automation: Leo T's face at a mission's right edge covers the first letter of the name beside it for a moment, and two changeovers have
  0.2 to 0.4 s with little on the picture. Monitoring Live: about 0.4 s of plain blue with only the key words at 8 s (between the push into the disc and the window);
  while a board's tab changes the two tables show through each other for about 0.2 s; in the Usage Report the hand presses a row's name and covers the first letters of
  the row under it; the filter line still says "Proof: Photo or Video" over a row that has none. Risk Prevention: two changeovers dip to bare blue for about 0.15 s (20.6
  and 46.25 s); in the shield scene the two claims are red for about 0.8 s each before they turn gray.

## Monitoring Live: the user's remarks of 2026-12-06

### "When" outlines the report's Triggered column

The user, of the line "What risks were identified, when, and by who", with a picture of the product's column (a header "Triggered" with its menu, a date on every row,
`06/22/2026 12:49 PM`): "here when we say when highlight (u need to add the column triggered for dates) the triggered column".

- The report of that scene (Risk & Liability's HR Survey Records, components/sections/RiskStage.jsx `Report`) has a **Triggered** column when asked for: `state.triggered`
  (opt-in: the section's slides and Risk Prevention's film draw as they did). A date on every row: a person's row says when their latest mission was triggered (`LAST`),
  each of the opened person's missions its own (`TAKEN_AT`: the surveys on the 23rd of each month at 9, as the survey's card says), in the product's format.
- **It stands after Position** (`.sec-rk-trig`, components/sections/risk-liability.css: 170 px, x 1040 to 1210 of the table): an opened survey's answers end at x 924, so
  the column's outline runs past them over empty page. As the second column it would have run through the answers' Response column.
- At "when" the WHOLE column is outlined, from its title down to the opened person's last row: one box, `triggered-col` (`TRIG_PICK`; the people down to the opened one
  are in one block that holds it), `P.triggered` and `mark(B.rWhen, ...)` in lib/remotion/monitoringWebCut.mjs. It was the survey's name. "Risks" is still the answers'
  Response column, "who" his name.
- Looked at as stills with the outlines drawn (`mshots.mjs`, 21.4 to 23.8 s of the motion look), and Risk Prevention's report shot again (unchanged). Not played.

### The durations: Name, Type, Open, Claimed, Duration, and a phone that opens each mission

The user, of the line "They can assess the duration of every Training, Task, Checklist, Audit, Survey, and Ticket": "here show column called Type for the type of mission,
so better if we have name, type, open, claimed and duration and nothing else, and on the right of the board in empty space show a phone with each mission opens up when
mentioning it with content".

- The History of that scene has FIVE columns and nothing else: Name 330, **Type** 130, Open 135, Claimed 135, Duration 135 (`HIST_FIVE`, `BOARDS.durations.columns`,
  lib/remotion/monitoringWebCut.mjs; the old eleven are kept as `wide`). The table stands at its own width (865 px) at the page's left (`.is-narrow .ow-table { min-width:0 }`).
- **A phone at the board's right** (`HIST_PHONE`: x 1012, y 96, 0.79 of the product's phone, 317 x 632; `.rc-ml-over`, z 6, over the page): it rises in as the History comes,
  its Team Board on "Closed - 6" with the six missions of the day; **at each word of the line that mission opens in it with its content** (`OPENED`, `OPEN_CONTENT`;
  `HistoryPhone`, `Opened` in components/remotion/MonitoringWebCut.jsx): the training as the product's `LessonMission`, the task, checklist, audit, survey and ticket as the
  sections' `Panel` + `Question`; its header says the TYPE; every mission is closed (gray pill, "Closed" footer). On the board the mission's row is tinted and its Duration
  cell outlined (`board.picked`); the phone's gray pill is that Duration, the plain time at its left the row's Claimed.
- No camera on the page in this scene any more (`HIST_IN` is gone). Beats `B.phoneIn`, `B.phoneOut`. In real seconds: History pressed 30.50, phone in 30.90, the Duration
  column outlined 31.78, Training 32.98, Task 33.89, Checklist 34.93, Audit 35.97, Survey 36.91, Ticket 38.20, phone out 39.03. Same length, 98.1 s.
- Looked at as stills with outlines and cursor (30.3 to 39.9 s every 0.3 s, `exports/mt-frames/ml-15`, and at 0.75 of the size). Not played.
- To know: each mission is open 0.6 to 1 s, the time the line's own pauses ("[pause 0.3]") give it: it is recognised by its header and layout, not read; longer pauses in the
  line would give each more. The Type column says "Media" for the training (the product's type) where the narrator says "Training". The cursor passes the phone's top left
  corner on its way to Reports as the phone fades.

### The durations, the same day: the other columns behind the phone, the right side dimmed, the phone slides in, the whole row outlined

Three remarks of the user on the scene above, with pictures of it: "add the other columns behind the phone just dim down what's next to phone, and also animate phone
in"; then, of a veil that started at the table's header, "dim the whole right side even up"; then "highlight the whole row of mission we are highlighting not just
duration". This REPLACES "five columns and nothing else", "the table at its own width" and "its Duration cell outlined" of the subsection above.

- **The History goes on behind the phone.** After the five columns the table has its own other columns to the page's right edge: Opened At 180, Closed At 180, Closed By
  160, Activity 110, Position 105 (`HIST_REST`, `HIST_ALL`: 1600 px, the page's width; lib/remotion/monitoringWebCut.mjs). The five are still first, in the same order.
- **The whole right side of the page is dimmed** from the end of Duration (x 865, `HIST_DIM.x`, `BOARDS.durations.dim`) to the page's right edge, FROM THE PAGE'S TOP, its
  bars too, to its bottom: a dark veil (`.rc-ml-dim`, 40 %, its left edge soft over 26 px; `SideDim` in components/remotion/MonitoringWebCut.jsx; `board.dim`). It comes
  with the phone (0.45 s) and has gone as Reports is pressed (the cursor's next click is in that side).
- **The phone slides up into its place** (`PHONE_RISE`: 0.8 s, fast then slowing, 1 % past its place, about 7 px, then settling; `phone.rise`): from under the page's
  bottom edge, where its layer is cut (`.rc-ml-phoneclip`: it comes out of the band's straight edge, never over the key words). It only faded in before, a little lower
  (the motion look's `enters.phone` is gone: the film moves it itself).
- **The opened mission's WHOLE ROW is outlined**, from its name to its Duration (the five columns that are looked at; the dimmed side keeps the product's picked-row
  tint): a board mark `{kind: 'cells', col: 'name', upto: 'duration', rows: [id]}`. `upto` is new in components/remotion/BoardParts.jsx `BoardMarks` (a block of cells
  that runs on to another column's right edge; additive, no other film says it). The Duration column is still outlined whole before the first type is named.
- Looked at as stills with outlines and cursor (30.6 to 39.35 s; the entrance every 0.08 s). Not played. Same length, 98.1 s.

## Risk Prevention: the key words down and centred (2026-12-06)

The user, with a picture of the survey, its arrow and the alert ticket, the words "Alert Tickets / Are Triggered / To Management" in three lines down right, under the
ticket: "in scenes like this, I would prefer if text is down and centered".

- **RULE, every motion look: where the art is a group in the upper part of the picture (a mission and what it raises, cards, an arrow), the key words are DOWN AND
  CENTRED under it, on one line, as every other scene's are; never tucked beside or under one piece of the art.** Words stay beside only next to a tall opened mission
  or a phone that fills the picture's height (there is no room under it).
- Risk Prevention's motion look (lib/remotion/riskWebCut.mjs): `detect` and `delays` no longer say `beside` (`downRight()` gives nothing in the motion look; the other
  tellings keep it), and their key words are one line each: "Survey Answers Detect *HR Violations*", "*Alert Tickets* Are Triggered To Management", "*Unacceptable
  Delays*", "Can Trigger *Escalation Alerts*".
- With the words under the art the survey stood at the left of an empty picture for three seconds, so **the opened survey is alone in the middle while it is answered and
  glides left to its place once the Yes is pressed, the ticket popping at its right as it lands** (`MID_X`, `TO_LEFT`, `B.toLeft`; Requesting Maintenance's way: a panel
  that stays open glides left as what it raises pops). The ticket waits for the survey to land (its arrow starts at the survey's place).
- NOT changed: `guided` and `evidence` (the ticket opened as tall as the picture, its words in the middle at its right).
- Looked at as stills with outlines and cursor drawn (20.9 to 32.4 s). Not played. Same length, 86.5 s.

## Certification Tracking: a check on each lesson done (2026-12-06)

The user, of "A person is automatically issued a Certificate, upon completing the required Courses": "once person completes a mission show a checkmark in same style of
video on each mission done".

- As each of his four lessons is completed on his phone's board, **a check pops on its card**: the film's own check, the one of its first scene's seal (a green disc
  `#007a33`, a white check, a white rim), 32 px, at the card's right in the room between its timer's pill and its date (41 px down the card: clear of both), a green ring
  beating out of it once. `DoneCheck`, `.rc-ct-done` (components/remotion/CertTrackingCut.jsx / .css); a card says `check` and `ring` (0 to 1).
- The completed lesson's pill snaps gray (a closed mission's) at the same moment, the card keeps still 0.3 s with its check (`CHECKED.hold`), THEN leaves the Open list with
  it; its count changes as it leaves. **The four listed under Closed keep their check.**
- The lessons are completed 0.3 s earlier so the scene keeps its own speed: the last is checked just before his last word and leaves on it (`B.closes`, `CHECKED` in
  lib/remotion/certTrackingCut.mjs). Real seconds: checks at 25.84, 26.28, 26.71, 27.15; Closed tab 27.94. Action x1.03; same length, 92.8 s.
- Looked at as stills (25.7 to 28.7 s, and the phone up close at six moments). Not played.
- RULE (my reading: wherever a person completes several missions one after the other on a phone's board): each mission gets the film's check as it is completed, before it
  goes under Closed, and keeps it there.

## The landing page and the Website videos page, 2026-12-07: the last frame held, Cases by Industry under Knowledge, a thumbnail for each video

The user: "when video is done playing in storyboard?video=website-videos, stop at last frame do not reset. also in website fix the following: move cases by industry under
knowledge, generate a thumbnail for each video using same style of video and give somesort of conclusion/introduction with unique illustration to the video and following
same style."

What was looked at: the sixteen thumbnails, as pictures (the two contact sheets, and six at full size). What was NOT: the Website videos page and the landing page in a
browser (nothing was run), so the held last frame, the outline's new row and the posters on the page are written, not seen.

### A film that has played to its end stays on its last frame

`components/StoryboardRemotionCut.jsx`: the Player has `moveToBeginningWhenEnded={false}` (Remotion's default takes a film back to its first picture when it ends, so the
page showed the opening title again). The film now holds its last picture; Play there starts it again from the beginning (the Player's own behaviour at the last frame).
The same component draws the films of All videos, so they hold their last frame too. The illustration clips still loop.

### Cases by Industry is under Knowledge

The blue "Cases by Industry" link stood under every video of the reel. It is now the LAST ROW OF THE OUTLINE, right under Knowledge (`components/LandingToc.jsx`,
`.lp-cases`): where a section has its play button, a blue round button with a down arrow; then the words in the link's blue; one button, the whole row; a press takes you
down to the Use Cases section, as the link did (`onIndustries`). The phone's menu has the same row as its last entry, always (it was shown only in the full-video reel,
F4: the rule `html:not(.reel-full) .lp-menu-industries` is gone). The link under the videos is out of `components/DesktopReel.jsx` and `components/MobileReel.jsx`, and
its room went to the frame: `--dreel-frame-h` leaves 140 px (was 200), the phone's `--lf-tall` 50 px (was 100). `.stage-uc` / `.reel-uc` are still in the stylesheet
(`HeroVideo` uses the first). The home page of the reel is still the industries: not touched.

### A thumbnail for each video: an illustration of its own, NEVER a frame of the video

How I read the request: the THUMBNAIL gives the introduction, with a unique illustration, in the films' style. No scene was added to any film.

**A first set was refused.** It put one drawn scene of each film (the film drawn at a picked second, its backdrop and words hidden) over the title. The user: "u took a
screen from the videos, I want you to recreate them, look artistic and clean and perfect and not childish and unique not just in video".

**RULE: a thumbnail's illustration is drawn FOR the thumbnail and is found in no film. Never a frame, a crop or a scene of a video. It has to look like a designer's
piece: one idea, few parts, set in space with soft shadows and hairlines, the brand's blue, white and one yellow accent, the product's own small parts (Taskmaverick's
logo, the timer pills, the avatars) where a card is shown. Nothing childish: no slanted pills, stars, cartoon marks, emoji, bouncy shapes, thick outlines.**

A thumbnail (`components/remotion/LandingThumb.jsx` + `.css`, `.lt-*`) is a picture in the films' MOTION LOOK: the pale or the blue backdrop with the look's two giant
outlines (`TONES`, `DECO` of `lib/remotion/motionCore.mjs`), the illustration, and the words: the section's two words as a small label, then the title of the film the
section PLAYS in the title's type (Montserrat 500, the words that matter 800 in the brand's blue; white on the blue).

- 1920 x 1080: the words at the left, in the middle of the height, left-aligned, a short line before the label; the illustration at the right.
- 1080 x 1920 (a phone held upright, where the page's frame is 9:16): the illustration on top, the words under it, centred, the label between two short lines; the title
  is wrapped again there in lines of at most 17 letters. The two are one group in the middle of the height, a little room left under it for the page's play pill.

The eight illustrations are `ARTS` in `components/remotion/LandingThumbArt.jsx` + `.css` (`.la-*`), each drawn in a box of 900 x 640 (`ART`), the blue and the pale ones
alternating:

| Section | Tone | The illustration | Title |
|---|---|---|---|
| Training | blue | a yellow line rising, four small lessons (text, audio, video, text) growing along it up to one big lesson, Fire Safety, its video ready to play | Constant Training Is Essential To Business Success |
| Certification | pale | a certificate (Workplace Safety, Ben R, its seal, Term / Issued / Expires) in a dial: a blue arc for the time it is valid, a dotted yellow one for its renewal | Certifications Can Be Automatically Tracked And Updated In Taskmaverick |
| Workflow | blue | a board of three glass lanes seen in space; one mission lifted out of Open by a person, level with the place it takes in Claimed (a straight line, as on the product) | Success Is Optimized When Teams Take Initiatives On Their Own |
| Auditing | pale | a month lying in space, its past audits checked, today's day lit; a dotted line from that day up to the audit that is due | Audits Are Automatically Assigned Exactly When Due |
| Risk | blue | a radar round the scales of justice on an octagon plate; four risks found on it, each with its label on a plumb line | HR Risks Can Cause Significant Legal Liability, And Increase Insurance Costs |
| Break | pale | a team's shift as five bars, the breaks in yellow one after the other, the line of now; a chip "On Break 1 / 2" | Effective Break Management Is Key To Business Efficiency |
| Monitoring | blue | a globe with its places, a pulse line across the picture, a phone with the live overview | From Anywhere, Managers Can Keep A Finger On The Pulse Of Their Business |
| Knowledge | pale | the company's knowledge as a stack of sheets in space, dotted lines from it to three people of the team | Successful Business Cannot Be Dependent On Tribal Knowledge |

How they are built, for the next one:

- Shared small parts at the top of the file: `Logo` (Taskmaverick's own, `/mission-logo.png`), `Face` (`/avatars/<n>.png`), `Pill` (the product's timer colours), `Bar`
  (a line of text not written), `Halo` (thin rings, ticks), `Lines` (an SVG over the whole box), `Check`.
- Things are set in space with CSS 3D (`.la-space`, a perspective of 2000 px) and two shadows (`--la-shadow`, `--la-shadow-far`), not drawn flat.
- **A hairline that ties two things set in space is MEASURED on the picture** (`useSpots(n)`: `mark(i)` on each thing, `spots[i]` its box in the art's px), never
  placed by eye: the calendar's due day and the audit, the stack's corner and each face. A first try by eye missed the day by 40 px.
- The illustration must fit BOTH shapes: nothing may reach outside x 30 to 870 of its box (the tall picture is only 20 px wider than the art), labels included.
- Workflow's taken mission has NO name on it and one face at its right edge (one avatar a person, an Open mission has no performer).

Auditing: the landing's section still plays Dynamic Auditing's film, so the title is that film's. The day the section plays Auditing Effectively, run the script again:
the title follows by itself.

**Made by `scripts/landing-thumbs.mjs`** (`npm run gen:thumbs`; no site needs to run, about 17 s; it uses the render project's bundler and renderer, D:/Documents/Saas/videos,
whose `public/` serves the logo and the avatars): for each section it reads the title of the film the section plays (`lib/chapters.js`; the film's plan, its words that
matter from `look.motion.em.title`, or `EM` in the script for a film with no motion look), draws the two shapes (`Thumb`, `Thumb-Tall`) and writes
`public/landing/thumbs/<section>.webp` and `<section>-tall.webp` (55 to 100 KB each), the PNGs and two contact sheets in `exports/mt-frames/thumbs/` (`sheet-wide.jpg`,
`sheet-tall.jpg`) to look at. `--only training,risk`; `--art`: the illustrations alone, no words; `--no-sheet`. **Run it again after a film's title changes, a section
gets another film or an illustration is changed; look at both sheets; raise `LANDING_THUMBS.v` in `lib/chapters.js`** (the pictures are asked with `?v=`; it is 3);
commit `public/landing/thumbs/`.

**On the page** (`components/LandingFilm.jsx`, `thumbOf(chapter)` in `lib/chapters.js`, by the chapter's SECTION so that landing content saved from /admin keeps it): the
poster is a `<picture>` (the 9:16 one on the frame's own media query, `PHONE`), never cut (`object-fit: contain`), the frame in the picture's tone (`.has-thumb.is-pale`
/ `.is-blue`, app/globals.css); the poster's own label, title and yellow line are not shown (the words are in the picture; the `alt` says the title); the play pill
with the film's length is at the bottom, blue on the pale, white on the blue, and holds the spinner while the film loads. A section with no thumbnail keeps the poster
made of text. The thumbnails' words are English, as the films are: they are not translated with the page.

### The missions and the timers in a thumbnail are the product's own (the same day)

The user, with a picture of the Workflow thumbnail's board: "this looks good, but I would love to see realistic UI to us when we make something, so keep it same just
change the missions UI to be same as ours and accurate, like timers, fonts etc.."; then, with a picture of the Monitoring thumbnail's phone: "here also make sure the
timers looks like ours".

**RULE: whatever of the product is shown in something we draw (a thumbnail, an illustration, a drawn scene) is the product's own UI: its own component, its fonts, its
timers and its states. Never a look-alike card or pill.** The composition stays ours; the product's pieces in it are real.

- A mission in a thumbnail is `Chip` (`components/remotion/LandingThumbArt.jsx`): the product's `MissionChip` inside the wrappers the films use to draw a chip out of
  its board (`FlowPart`'s: `.iq2-iso-layer` > `.mi-interactive--tablet.mi-reference.iq2-iso.sec-chip` > `.mi-tablet-board.iq2-iso-board` > `.iq2-iso-stack`), 334 x 129
  board units, scaled by `k`. The file imports `ReferenceBoard.css`, `ImprovedQualityV2Demo.css` and `sections/sections.css` for it. Workflow's board (six chips, 0.72)
  and Auditing's audit (1.1) are chips; the card I had drawn (`Mission`, `.la-mission*`, `.la-audit-*`) is gone.
- Their states follow the timers' rules: Open = the Timer pill alone, the longest on top; Claimed = the execution timer and the performer (an avatar at the name's
  place); Closed = both stopped, the pill gray, the performer's name. The mission being taken is still an Open one: no execution timer, no name, one face at its edge.
- A timer anywhere else in an illustration (`Pill`, `.la-pill`: Monitoring's phone, Break's chip) is the product's pill at any size: Poppins 600, tabular numbers,
  1.75 em tall, ends of 0.5625 em, a radius of 1 em; green #007a33, orange #ed7f04, red #bd1f59, gray #686f76 (`.chip-pill` in `app/globals.css` is the reference).
- The chip holds plain `<img>`s (the logo, an avatar): the render waits for every `document.images` before the still (`scripts/landing-thumbs.mjs`).
- Still drawn by hand, not product components: Certification's certificate, Training's lesson cards, Monitoring's phone list, Break's bars, Knowledge's sheets.
- `LANDING_THUMBS.v` is 3.

Looked at as pictures after the change: Workflow in both shapes, Auditing, Monitoring.

## Workflow Automation: the team's circle at "No time is wasted on wondering what to do next" (2026-12-07)

The user: "in workflow when we say "No time is wasted on wondering what to do next" show the avatars on left that they go claim close go back etc. like a circle we did
before". Looked at as stills in the motion look (every 0.2 to 0.25 s of the scene, and both changeovers); NOT played in motion, listened to or rendered. No line and
no voice changed.

When the line starts the board has three missions being done (Restock Shelves, Ben R; Check The Storage Room, Carla M; Sort The Returns, Anna F). The scene is their
circle, by the team's rules (who claims sits on the mission, the same face closes it, straight lines only):

1. Their faces come on the three missions, at the name's place.
2. Ben R takes his to Closed, lets go, and is **back at the tablet's left**, in front of Open's first row. Carla M the same, in front of the second row.
3. Anna F closes hers while Ben R takes the mission in front of him to Claimed. She is back in front of the third row.
4. Carla M takes the mission in front of her, then Anna F hers. At every claim the missions under it go up and a new one is posted on Open's last row (Refill The
   Supplies, Tidy The Entrance, Empty The Bins), so nobody ever faces an empty row.

It ends on three other missions being done by the same three, each face at the name's place, and three more waiting in Open.

- `lib/remotion/workflowCut.mjs`: `CIRCLE_TEAM` (ben row 0, carla row 1, anna row 2), `NEXT_UP`, `CIRCLE` {gap, deploy, in, early}; the beats `B.circ` (five changes of
  the board, `M + CIRCLE.gap` apart, the first as the key words are written), `B.circIn`, `B.circPosts`, `B.circEnd`; the board's steps 5 to 9 (`STEPS`, `TAKEN`,
  `takenOf`, `doing`); the turns `circleTurns` given to `crewAt` (`sat`: already on the mission; `closes`: `home: true`, he is seen at his seat again; `claims`);
  `stateAt().circle`.
- `components/remotion/WorkflowCut.jsx`: the layer `circle`, the shared `Crew` (SectionParts.jsx) over the tablet.
- **Why this order.** The film's tablet (`MotionTablet`) glides every card with ONE progress: one change of the board at a time. A mission that is still popping is
  not glided. Claimed and Closed close up by `lane`. Three closes from row 1, then the claims landing under one another, is the only order in which every move is a
  straight line; the third close and the first claim are one change (Claimed is empty as his mission lands, so it lands on row 1). A new mission is posted
  `CIRCLE.deploy` (0.34 s) after a claim starts, so its pop is over before the next change takes it.
- A close's `back` is `CIRCLE.early` (0.16 s) before the mission has landed: each person is seen at the left about 0.4 s before setting off again. In the first
  shoot they were there for a blink.
- **The circle is longer than the line.** The narrator says it in 2.9 s; the circle ends 4.9 s after the scene starts. The words and the tablet stay
  (`nextUp.tail`), and the next line starts 2.7 s after his last word, the board moving all that time. The film is 177.3 s in the motion look (175.1 s before).
- This scene is the exception to "he is not shown getting back to the left" (the user, 2026-12-03, of two other scenes): here the way back is what was asked.
- The plan is every telling's; only the motion look was looked at. `node exports/mt-frames/wa-board.mjs <layout> t1,t2,...` prints the board's columns and the crew
  at real seconds.

## The editable version of a film, above its video (2026-12-07; Training Innovation only)

The user, on Website videos: "add a way in storyboard, where when I double click the video it opens up an editable version of the video above, where it
doesn't have the motion but every assets used in video", "I should be able to edit everything, replace images, and change text", then "do it just for
training innovation". **Written and checked as data in node; NOT opened in a browser, clicked or looked at.**

**What it does.** On `/storyboard?video=website-videos`, a double-click on the Training Innovation video holds it and opens, ABOVE the video's block on the
canvas, the frame it is on as a STILL (no motion): the film's own composition at that frame (Remotion's `Thumbnail`), so every text and picture of it is there.
The page glides to it.

- The pointer lights up what is under it (a blue box and a label).
- **A click on a text retypes it in place.** Enter keeps, Esc leaves, emptied (or the film's own text typed again): the film's own text back.
- **A click on a picture** opens "Replace picture…" (a file from the computer) and, once replaced, "Put the original back". A picture file can also be
  DROPPED on a picture.
- The still follows the video while it is held: move the video's bar, or use "‹ Scene" / "Scene ›" in the still's bar (each scene a little before its end,
  where all of it is on the picture).
- "N replaced · put all back" in the bar takes every replaced text and picture of the film away at once. Close, or Esc, closes it.

**What is changed is THE FILM'S**, not a copy: the video under the still, the landing page and a render all show it.

**How it is kept** (`lib/remotion/cutReplaced.mjs`). With the film's saved words, `edits.cuts['MT-Cut'].words`, under hashed keys:
`text:<hash of the film's own text>` = `"<the film's text>\n<the new text>"` and `image:<hash of the file's path>` = `"<the film's path>\n<the new path>"`
(`textKey`, `imageKey`, `replacedValue`, `replacedOf`). They are kept as typed (no Title Case: `UI_TEXT` in `lib/remotion/cutWords.mjs`; `MAX_KEYS` 400).
The film's OWN words (title, key words, labels, the narrator's lines: `[data-rc-text]`) keep their own keys, retyped as a double-click on a video always did.

**How it is drawn** (`useReplaced` in `components/remotion/CutParts.jsx`, called by `CutFrame` for a film that passes its `words`: Training Innovation's
component does). No film is written for it: what the film has drawn is changed ON THE PICTURE under `.rc-root` each time it draws. A text node that says
exactly a replaced text says the new one; an `<img>` (or an inline `background-image`) showing a replaced file shows the new one. A MutationObserver puts
them again when the film mounts or rewrites something; each changed node keeps what the film had (`__rc`, `__rcBg`), put back when the replacement goes. A
render waits for a replaced picture (`delayRender`).

**So:** a replaced text is replaced EVERYWHERE the film writes exactly that text (a lesson's name on its card, in its opened mission, in the report), a
replaced picture everywhere that file is shown. That is on purpose: one name, one picture.

**The pictures.** `POST /api/storyboard/asset` (local site only, 404 in production; png / jpg / webp / gif / avif, 20 MB at most) keeps the file in
`public/storyboard-art/replaced/<board>/` and copies it to the render project (`D:/Documents/Saas/videos/public/...`) when it is there. **Commit that folder
with `content/storyboard/website-micro-training.json` for the deployed site to show a replaced picture.**

**The files.** `components/StoryboardCutStill.jsx` + `.css` (`.sb-st-*`: the still, its bar, the hover box, the text box, the picture's menu; `assetAt` says
what is under the pointer), `components/StoryboardRemotionCut.jsx` (`editable`, `openStill`, `closeStill`, `stops`; the still follows the held frame in
`paint`), `components/StoryboardAllVideos.jsx` (`reveal`: the page glides to the still), `lib/remotion/cutReplaced.mjs` (`EDITABLE_FILMS`),
`app/api/storyboard/asset/route.js`.

**Limits, as written.**
- Timers, counts and dates' digits follow the film: not retyped. Videos inside the film are not replaced. A picture that comes from a stylesheet's class
  (not an `<img>` nor an inline style) cannot be replaced.
- A longer text is not laid out again by the film: it can wrap or run out of its card. An outline measured on a retyped text can be one draw late on a still.
- Only the horizontal film, and only Training Innovation (`EDITABLE_FILMS`). Another film: add its board there and pass `words` to its `CutFrame`.
- On every other film a double-click retypes the film's words in the video, as before.

## Training Innovation in three shorter videos (2026-12-09)

The user: "split training into 3 videos that are talking each about one specific idea, like integrated training etc.. so we can have less time per video,
more engaging ... the split doesn't have to be like the video's sequencing ... it should 100% make sense to consultants. you can [add] other
illustration/motion graphics ... make the split in /storyboard but keep the main video same so I can compare it to the splits under it."
Looked at as stills (each split's start, every cut, its end, frames through its middle; the page itself in a muted headless Chrome). NOT played in motion,
listened to or rendered. The two new voice lines are made (Marie).

**Where:** `/storyboard?video=website-videos`, a line of its own right under the films, "Training Innovation · in three shorter videos". The main video is
untouched: its plan is the same as the committed one in every telling (checked key by key and state by state in node).

| Video | What it says | Made of (the film's own seconds) | Length |
| --- | --- | --- | --- |
| 1 of 3 · Micro-Training | training is postponed; short lessons, a few seconds each, spread over the days, repeated when critical | the film from its start to the end of "Critical lessons can be repeated more often ..." | 79.8 s |
| 2 of 3 · Integrated Training | training belongs inside the work | a NEW title, "Training And Working Should Not / Be Performed In Silos", with its drawing → the checklist block ("For example, a training can be injected into a checklist ..." to "Failing the Quiz ...") → the Knowledge Base scene, which the film shows EARLIER → a NEW closing title under the logo, "Taskmaverick Optimizes Outcomes By / Incorporating Training Into The Workflow" | 80.6 s |
| 3 of 3 · Reactive Training | training assigned by what happens, and the records that prove it | "In addition to being planned, training can also be reactive" → the audit → the test → the reports → the records' illustration | 75.8 s |

The title "Training Can Also Be Automated In Reaction To Events" is in none of the three (the third opens on the title that follows it in the film).
The two new titles are THE USER'S OWN CLOSING WORDS cut in two (the film's `conclusion` line, "Training and working should not be performed in silos.
Taskmaverick optimizes outcomes by incorporating training into the workflow."): no words of mine.

**How it is made: a split is not another film, it is the film's own stretches played in another order.**

- `lib/remotion/microTrainingCut.mjs`: the layout `'narrator-motion-split'` (`SPLIT_LAYOUT`) is the motion look (`motionLike`) plus the two titles
  (`SPLIT_TITLES`, the sentences `silos` and `incorporate`, their lines in `NARRATION`), the drawing's beats (`silosArt`, `look.motion.titleArt.silos`) and
  `plan.splits` = {micro, integrated, reactive}: each `{parts: [{from, to}], hold}` in PLAN seconds. A plan is cached by its words and its layout, which is why
  this is a layout and not a flag. No variation, no look, no render command: nothing on the page plays this layout as a film.
- `lib/remotion/cutSplit.mjs` `splitOf(plan, id)`: the stretches in frames, where each stands in the split, the backdrop tone each opens on, `filmFrame` /
  `filmSeconds` (a split's second → the film's), `coverAt` (the dip between two stretches: the picture goes into the next stretch's backdrop, `SPLIT.dip`
  0.3 s, and stays covered while that stretch's own backdrop flip ends).
- `components/remotion/CutSplit.jsx`: the film's component in nested `<Sequence>`s (outer: where the stretch stands; inner `from={-film frame}`: the film's
  clock), `only` = the stretch (its voice lines alone), `premountFor`, the dip over them, and a `<Freeze>` on the last frame for `hold`.
- The drawing: `MotionSilos` in `components/remotion/MicroTrainingMotion.jsx` (`.rc-wmm-tt-silo`, `.rc-wmm-tt-step`), no words: over the title the work's
  steps in one dashed enclosure and the lessons in another; at "not" the enclosures go and their contents dim; under the title one line with the work's
  steps on it, a lesson with Taskmaverick's logo dropping INTO it, the steps before it checked. Listed as an illustration clip too (`silos`).
- The page: `SPLITS`, `splitsOf`, `splitsRowName`, `clipNameOf`, `SPLIT_MARK` in `lib/storyboardIllustrations.mjs`; `layoutAll`
  (`lib/storyboardAllVideos.mjs`) puts the line under the films; `components/StoryboardRemotionCut.jsx` plays a `clip.split` with `CutSplit`, its own
  frames and seconds (it does not loop; its poster is 3.2 s in); a split is a clip as an illustration is: its own bar, comments kept under
  "<film> · Split · <name>" whatever variation plays, listed in the film's inspector, NO script box, no Export.

**What follows the film by itself:** a split reads the film's words, voice and art, so a script line retyped on the main video, a voice made again or a scene
fixed in the film is in the splits at once. Not the two new titles: retyped only in the plan (`SPLIT_TITLES`, `NARRATION`), then
`node scripts/generate-voice.mjs --video website-micro-training --layout narrator-motion-split --line silos,incorporate`.

**To look:** `node exports/mt-frames/splits.mjs` (each split's stretches and length, in real seconds);
`node exports/mt-frames/shots.mjs --layout narrator-motion-split --split integrated --out <folder> --times 59,59.4,59.8,60.2 --sheet 2x2` (the times are
the SPLIT's own seconds; `/cut-stage`'s `window.__cut.show` takes the split as a sixth argument);
`node exports/mt-frames/pageshot.mjs --url "/storyboard?video=website-videos" --out <file.png> --wheel 800` (the page, muted, nothing played).

**Not done:** no composition in the render project (no MP4 of a split), not on the landing page, no vertical telling. Between the checklist and the
Knowledge Base the picture is the pale backdrop alone for about 0.6 s (the dip, then the tablet's own entrance).

**Another film split the same way:** its plan says `splits` (in a layout of its own if it needs extra titles), its board gets rows in `SPLITS`; the rest is shared.

## Workflow Automation in three shorter videos (2026-12-09)

The user, after Training Innovation's: "do the same to workflow, split it to three". Looked at as stills (each split's start, every cut, its end, frames
through its middle; the page in a muted headless Chrome). NOT played in motion, listened to or rendered. No voice was made: nothing was added to the film.

On `/storyboard?video=website-videos`, the line "Workflow Automation · in three shorter videos", under Training Innovation's line. The three use EVERY scene
of the film once, and the main video is untouched (its plan only gained the list `splits`).

| Video | Idea | Made of (the film's own seconds) | Length |
| --- | --- | --- | --- |
| 1 of 3 · Self-Guided Teams | teams take the initiative: nobody has to guide or remind them | the film's title, "There is no need for managers ..." and "Taskmaverick automatically guides ..." (0 → 14.7) → what guides them as they work: Knowledge Base, checklist on a phone, translation, training in the workflow (69.1 → 91.1) → the film's own end from "Taskmaverick empowers bottom-up leadership ..." (152.8 → 177.3) | 61.2 s |
| 2 of 3 · Measured Performance | every mission is assigned, timed and credited | "Work missions can be automatically assigned to individuals ..." to "Reward points ..." (15.1 → 68.4), held on the scoreboard | 54.9 s |
| 3 of 3 · Planning And Processes | how work is planned and posted | "Managers are provided with Planning Dashboards ..." to "Or a Process can post missions in a sequence ..." (91.4 → 152.3) | 62.2 s |

The three names are the page's labels (mine); they are not in the videos. **No title and no word was added**: video 1 opens on the film's title; videos 2 and 3
open straight on their first sentence (there is no line of the user's script to make a title of; a title each would be words of mine).

- `lib/remotion/workflowCut.mjs`: `splits` in the plan of the motion look itself (`guided`, `measured`, `planned`): no layout of its own, since nothing is added.
  `components/remotion/WorkflowCut.jsx` takes `only`.
- `lib/storyboardIllustrations.mjs` `SPLITS['website-workflow']` (layout 'narrator-motion'; `poster`: the second a split's still picture is taken at).
- **Every film's line of splits starts at the left, beside its label**, one line under the other (`layoutAll`).
- **The narrator's voice is the split's own now, for every split** (`SplitVoice`, components/remotion/CutSplit.jsx; the films are told to play none, `NO_VOICE`):
  a line that starts in a stretch is played to its end, also over the held last picture. Why: `measured` ends ON THE SCOREBOARD, which the film takes away 0.33 s
  before the last word of "... with gamification" (`B.gameEnd`); sound under a `<Freeze>` halts, so the word would have been lost. Its `hold` is that 0.33 s + 1.2 s.
  What is HEARD inside a scene (a lesson read aloud) is still the film's.
- To look: `node exports/mt-frames/splits.mjs website-workflow`; `shots.mjs --board website-workflow --layout narrator-motion --split guided|measured|planned`;
  `pageshot.mjs --url "/storyboard?video=website-videos" --wheel 1230`.

Not done: no MP4 of a split (no composition in the render project), not on the landing page.

### The same evening: a title card on videos 2 and 3, a drawing round video 1's title, and no pill on a split's head

The user, asked whether videos 2 and 3 should open on a title card: "yes sure", and "remove this [the "Split · Workflow Automation" pill] so I can read the text
of the slide on top of video easily"; then "add illustration to first title in first video: self-guided teams". Looked at as stills; NOT played, listened to
or rendered. Two voice lines made (Marie). **What this section says replaces "No title and no word was added" and "no layout of its own" above.**

| Video | Opens on | Length |
| --- | --- | --- |
| 1 of 3 · Self-Guided Teams | the film's title, now with a drawing round it (`MotionInitiative`) | 61.2 s |
| 2 of 3 · Measured Performance | "Every Contribution Should Be / Measured And Recognized" (`MotionMeasure`) | 59.0 s |
| 3 of 3 · Planning And Processes | "Work Should Be Planned / And Posted Automatically" (`MotionPost`) | 66.2 s |

- **The two titles' words are MINE**, in the films' hand (what should be): the script has no line for them. `SPLIT_TITLES`, `NARRATION.measured` /
  `NARRATION.planned` (lib/remotion/workflowCut.mjs). To change one: its lines and its narrator's line there, then
  `node scripts/generate-voice.mjs --video website-workflow --layout narrator-motion-split --line measured,planned`.
- **All of it is in the layout `'narrator-motion-split'` only** (`SPLIT_LAYOUT`, `motionLike`, `splitting`): the two titles (`splitTitle`, before `personal` and before
  `planning`), `plan.splits`, the three drawings, and the art shown from the first frame (`told.artAt`: the film hides its art under its opening title). The main
  film's plan was checked equal to the committed one in the tellings 'narrator-motion', 'narrator' and plain (every key, states every 5 frames; two beats were
  added with the values they had, `B.dialOut`, `B.workEnd`).
- **What a title put before a scene needs** (found on the stills): what the scene before gives way to has to give way to the TITLE (`B.dialOut`: the dial went as
  the phones came; `B.workEnd`: the checklist as the planning page came), the camera is set whole for it, and the title has gone before a camera key with no length
  (the planning page's window: the title was seen jumping down while it faded; `planning` now starts 0.4 s later there).
- **The drawings** (components/remotion/WorkflowMotion.jsx + .css; no words; beats in `motionScenes`: `initiative`, `measure`, `post`; clips in
  `ILLUSTRATIONS['website-workflow']`):
  - `MotionInitiative`, on the pale: four missions wait under the title; at "teams" the team pops as a group; from "take" on each goes to a mission BY ITSELF in a
    hop and stands at its left end, the mission checked; over the title four bars fill as the missions are checked, a star on the last. Its beats are the title's
    words as measured in the narrator's audio (`told.titleSaid.starts`).
  - `MotionMeasure`: three missions over the title, who did each under it; at "measured" the product's green timer pops on each and counts in real seconds; at
    "recognized" a yellow star on each person, a ring going out of it.
  - `MotionPost`: a day as a white track with its hours ticked, a block of work landing in each part at "planned"; at "posted" a line is drawn under the title and a
    mission pops on it under each block.
- **No pill on a split's head** (components/StoryboardAllVideos.jsx): "Split · <film>" is gone, the split's name is read whole; its line's label says the film. An
  illustration clip keeps its "Illustration · <film>" pill.

## Training's three shorter videos: the comments of 2026-12-09

The user: "fix the 3 videos of trainign based on comments". Three pins, two on "1 of 3 · Micro-Training", one on "3 of 3 · Reactive Training". Looked at as stills
(`exports/mt-frames/mt-split-fix/`); NOT played in motion, listened to or rendered. The three comments are marked done.

**Everything is in the splits' own telling** (`splitting`, the layout 'narrator-motion-split', lib/remotion/microTrainingCut.mjs). The main film's plan was checked equal
to the committed one in the tellings 'narrator-motion', 'narrator-swipe', 'narrator' and plain (every key, states and cursor every 5 frames).

| Comment | What was done |
| --- | --- |
| Video 1, 34 s: "add this to text: the following is the proper way to use a fire extinguisher. Please follow the steps carefully." | The micro-lesson's text opens on those two sentences (`SPLIT_LESSON.intro`), and they are what is heard when its play is pressed (5.1 s; it was "Pull the pin, then aim at the base of the fire."). |
| Video 1, 34 s: "change the voiceover of the phone's voice over to a male" | Every lesson heard on a phone in the three videos is read by a man: `MALE_AUDIO` (four clips: the micro-lesson in English and in Spanish, the checklist's training in English and in Spanish), `HEAR_M`, `LIFT_HEAR_M`. scripts/generate-lesson-audio.mjs: a clip can say its own `voice`; `LESSON_VOICE_MALE` is ElevenLabs' "Brian", the same steady settings. Picked by its description: Claude cannot hear it. Video 2's training too is my reading of "the phone's voice over". |
| Video 1, 38.7 s: "add translation scene here" | A scene after the lesson is heard: the sentence `microEs`, whose narrator's line is the user's own `translate` line said again ("In support of multi-lingual environments, anything displayed can be instantly translated, at a press of a button."), key words "Instantly Translated". At "press" the cursor presses ES in the mission's header: the text is in Spanish (`SPLIT_LESSON.es`), "Spanish" over it, its title "Cómo usarlo", outlined; once he has stopped the cursor presses the play bar and the lesson is heard in Spanish, its first sentence; then Back as before. |
| Video 3, 3.3 s: "change voice to say, and change illustrations: So, we talked about how training can be planned. But what if ..." | The video opens on the sentence `plannedAsk`, a voice line of its own (13.3 s) saying the user's words; "Wouldn't be nice" as typed is said "Wouldn't it be nice". The words in the middle change with the voice, and the drawing is new (below). |

The lengths: video 1 92.7 s (it was 79.8 s), video 2 80.5 s, video 3 85.3 s (it was 75.8 s).

**Words in the middle that change with the voice** (`look.motion.titleSteps[<sentence id>]`: [{at, lines, em}], plan seconds; `MotionTitleSteps` in
components/remotion/MotionLook.jsx; opt-in, any motion look): a long line the narrator says over a title in the middle is shown part by part, each part his own words,
typed as a title is, the part before going as the next comes. Here: "We Talked About How / Training Can Be Planned", "But What If Training / Can Also Be Reactive?",
"Wouldn't It Be Nice If People Can Be / Assigned Training Automatically", "Based On Their Actions, Without A / Need For Management Interference". The title that stood
there, "In Addition To Being Planned, Training Can Also Be Reactive", is still the main film's.

**The drawing, `MotionAsk`** (components/remotion/MicroTrainingMotion.jsx, `.rc-wmm-tt-*`; beats `askArt` in the plan, each at its word; no words in it; the clip `ask`):

1. Planned: over the words the week, its lessons landing day after day; under them one steady line, a lesson at each of its marks.
2. Reactive: those go; the film's four events land round the words, each raising a lesson (`EVENT_PAIRS`).
3. Assigned automatically: those go; three people under the words, a line drawn from each to a lesson that lands beside them.
4. Based on their actions, without management: what each did pops on their face; a manager's megaphone lands over the words, is struck in red and grays; each lesson is checked.

**To change them:** the two narrator's lines are `NARRATION.microEs` and `NARRATION.plannedAsk`, then
`node scripts/generate-voice.mjs --video website-micro-training --layout narrator-motion-split --line microEs,plannedAsk`; the lesson's text and what is heard:
`SPLIT_LESSON`, `MALE_AUDIO`, then `node scripts/generate-lesson-audio.mjs`; the parts' words: `askArt`'s `steps`.

Not done: the same changes in the main video (the user asked to keep it as it is, to compare).
