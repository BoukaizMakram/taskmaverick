# CEO review, 2026-11-30: Training Innovation (and a look at Certification Tracking)

Source: `E:\2026-11-30 20-39-04.mp4` (9:49), transcribed locally (Whisper large-v3), its frames read every 5 s. The first 30 s have sound but no picture.
The page is `/storyboard?video=website-videos`, Training Innovation's Variation 3 (Narrator), 3:22 long. Times below are the recording's (the film's in brackets).

**Status: drafted from the recording, for the user to check. Nothing in the film has been changed yet.**

## 1. Repetition, shown as "one, two, three, four" (0:00 to 0:30, no picture)
- "When you come back to the repetitive training ... use the same thing when you talk about surveys. Surveys can be scheduled to happen more often ... one, two, three,
  four ... month one, month two, month three, month four. So create this way to express repetition."
- So: one picture of repetition (counted 1, 2, 3, 4; month 1 to month 4), the same for training here and for surveys later (Risk Prevention).

## 2. The drawn week, the opening art (0:30 to 4:10, on the film's 0:12)
- **Too busy.** "I would eliminate one of these ... I don't need the fourth one": one day column less.
- **Smaller, fit for the phone too.** "Think about your phone ... I don't know if it needs to be so wide, you can make them smaller so they fit easily on both."
- **It should read as a calendar.** The boxes WHITE with real words, not dark blue with grey bars: "maybe white with words so it looks like a calendar", "Meeting,
  Report, Actions ... something written ... not hard". Vague bars bother him: "you make me feel like is it my eyes not working or is there something here that I
  should read". The day headers the other way round: "this could be a blue with ... stronger white, and then this is white, so it's a cleaner calendar".
  "Only the training is yellow."
- **The story stays as it is, made clearer.** One big yellow block that says Training, on Monday, with a slot kept empty; it is pushed ("move it, move it, move it"),
  goes out and drops ("so this is your training", "training, one hour"). Then it comes back small: "a smaller one that says micro training, micro training, micro
  training", "two minute, two minute, two minute".
- Why: "that's why we have videos, otherwise we would have given people just a text ... we want to engage you in the idea."

## 3. The dashboards (4:15 to 4:40, on the film's 0:59)
- "By that same standard and feeling I would go to these boards here and I would just zoom like I told you: use the chips, use the times, day one, day two, day
  three, day four, how it accumulates." So: zoom in on the board; show mission chips with their times, counted day 1 to day 4, adding up.

## 4. Tests (4:45 to 5:55, on the film's 1:15 to 1:20)
- "We're too fast." He will improve the English with the user himself ("I'm going to improve the English here with you").
- What it should say, in his words: "People take the test and get assigned training if they answer incorrectly", "for each question they answer incorrectly they get
  assigned a training", "and you show two examples, boom boom".
- **The opened mission does not say what it is.** The test and the audit open straight on their questions under "Mission Details"; the card with "Test" / "Audit"
  on it is not seen. "It should say test. Do the same thing with audit ... the same for all ... and then checklist."

## 5. The checklist's training (6:00 to 6:20, on the film's 1:40 to 1:59)
- "When we do this flip into the quiz and flip back into the lesson, so it's easier to understand ... at the end it flips." Reading: the lesson card FLIPS over into
  its quiz at the end of the video, and flips back to the lesson (when the quiz is failed). Not certain.
- The reports (6:20 to 6:30): "all of these are good".

## 6. The order (6:25 to 8:20)
- "All of these are good except this one here, the knowledge" (the Knowledge Base, the film's last scene, 3:15).
- **The Knowledge Base goes BEFORE "Training Can Also Be Automated In Reaction To Events"**: "put it before the reactive training ... that people can also, while
  they're working, get this".
- **Then the checklist first, the audit second, the test last**, then the reports: "because it flows better as they work: if they're performing a checklist, it's
  within the checklist; if they get an audit, in reaction to the audit; when they get tested, in reaction to the test; and then we go into the reports."
- So the film's order becomes: ... critical, **knowledge**, reactive, **checkOpen, steps, checklists, translate, quiz, fail, retry**, **auditOpen, audits**,
  **testOpen, tests**, reportsPage ... byPerson, conclusion (today: reactive, tests, audits, checklist, reports, knowledge, conclusion). This moves lines of the
  narration out of the docx's order: the CEO's call.

## 7. Certification Tracking (8:20 to 9:05)
- "For the next video I don't think there is audio in it at all" (no voice: ElevenLabs refuses the account). He will look at it again later: "just do the fixes
  based on these things".
- **He likes the drawn art** (the clipboard of certificates, crossed out): "I like this type of art, actually, to say no more manual checklist."
- "Before checklists, as you follow the steps there's training in it, I like you to add that there too." Reading: the same kind of drawn art before a checklist
  scene (a paper checklist, then the steps with a training in them). Which film ("there") is not clear: Training Innovation's or Workflow Automation's checklist.

## 8. How to go on (9:15 to 9:45)
- "If you want these illustrations of the calendar and on the board of the missions and the time and the day one, day two ... create the illustration and we look at
  it together before you have to put it in video ... ping me when you're ready."
- So: the calendar and the day 1 / day 2 board as still pictures first, to show him, before they go into the film.

## Done, the same evening (the user: "do the comments the ceo said"; checked as data in node, files bundle, NOT run in a browser, looked at or played)
Training Innovation (lib/remotion/microTrainingCut.mjs, components/remotion/MicroTrainingCut.jsx):
- **2, the week:** four days (Mon to Thu), narrower, white columns under the site's blue headers with their day in strong white, every task a white box with its name and hour
  (`WEEK_TASKS`: Team Meeting, Weekly Report, One-on-One ...), only Training yellow ("Training · 1 hour"); pushed Mon → Tue → Wed → Thu, falls out, comes back as one
  "Micro training · 2 min" a day. The mobile film's week has the same four days.
- **1 and 3, the dashboards:** a camera on the Timeline (Automated Coaching's `Zoomed`, now exported, with an off-center framing `cx`): in on the 5th, its two lessons' MISSION
  CARDS pop in a dark panel at the right with the time each takes on its timer and their total (`STACK`, `DayStack`); "over time": in on his first four days, "Day 1" to
  "Day 4" a card each into the panel, the total counting up, then out to the whole month; repetition: in on Fire Safety and along its row, each return counted "Week 1" to
  "Week 4"; the critical lesson: out to the whole month, "Critical: n times a month" counting. The horizontal film only (the mobile film's card has no camera or panel).
- **4, opened missions say what they are:** the test, the audit and the checklist open on their top, the type on their summary outlined ("Test", "Audit", "Checklist"), then
  go up to their questions. No English changed (he will do it with the user).
- **5, the flip:** the checklist's training video turns over into its quiz; failed, it turns back to the lesson, which plays again; then over to the quiz again, passed
  (LearningStage `Work`'s `s.flip`, additive: the other films keep the quiz under the video).
- **6, the order:** ... critical, KNOWLEDGE BASE, "Training can also be automated in reaction to events", CHECKLIST, AUDIT, TEST, the reports, the closing title. The two step
  lines that said the order were reworded (mine, not the script's): "For example, a checklist can be sent as a mission", "A test can also be sent as a mission"; their voice made.
  198.5 s with the narrator.
- **Not done:** 7's "add that there too" (the drawn art before a checklist: which film is not clear), and the stills he offered to look at first (the user asked for the film).

## The transcript (made again 2026-12-01)
`exports/ceo-2026-11-30/transcript.txt` (not in git), Whisper large-v3, with times. What he said of the scenes from "over time" to the Knowledge Base, in his words:
- 0:00 to 0:30, repetition: "just put the training there so when you come back to the repetitive training and you're going to use the same thing when you talk about
  surveys ... one two three four ... every month, month one month two month three month four, so create this way to express repetition".
- 4:19 to 4:34, the boards ("over time"): "by that same standard and feeling I would go to these boards here and I would just zoom like I told you: use the chips, use the
  times, day one day two day three day four, how it accumulates".
- 7:17 to 7:44, the Knowledge Base: only where it goes ("put it before the reactive training ... that people can also while they're working get this"); nothing on how it looks.
- The critical lessons' line: nothing (it was added after, from the user's comment).
- 9:22 to 9:45: he offered to look at "these illustrations of the calendar and on the board of the mission and the time and the day one day two" as stills before the film.
