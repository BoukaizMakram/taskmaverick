'use client';
// The narrator's script, over the video on the All videos page (the user, 2026-11-18: "add the narator script for each scene on top of the video and the title down should go through the whole
// script for that specific scene"; then, of a first try that drew it inside the film: "not in video! I mean on top of it in the website UI so I can edit it and generate voice"; written, NOT
// tested). A board that plays a narrator's variation (the look `remotion-narrator`: the plan says `narrated`) has this bar in the room between its purple title and its picture
// (components/StoryboardRemotionCut.jsx draws it; never in the film, nor in an MP4):
//   - ONLY THE TEXT BOX, as wide as the picture (the user, the same day: "make it cleaner and give me more space remove that generate voice and put it on the right side or when I click
//     ctrl+enter. for the left remove it, keep it clean"): no label, no scene counter or arrows, no status line. It holds the line the narrator says for the SCENE THE VIDEO IS ON (a scene: a
//     title of the film, from the second its label comes in to the next one's; the opening title first) and follows the video as it plays;
//   - it is retyped in place: a press in the box stops the video; Enter or a press elsewhere keeps it (the words' key '<id>:voice' of the cut, as the Titles tab's second box: kept as typed on
//     lines of at most 100 letters, `wrapVoice`; emptied or typed back as the script has it: the script's line is back), Shift+Enter is a new line, Esc leaves it as it was;
//   - the voice: Ctrl+Enter in the box, or the small round button at the box's right (a note; green: the audio made is for exactly these words; blue: it is not, press to make it; pulsing:
//     being made; red: it could not be, the reason in its tooltip). Either keeps what is typed and has ElevenLabs make the audio of every line of this film that has none for its words
//     (POST /api/storyboard/voice, dev only: the Titles tab's own route, the demos' voice). Keeping a line does NOT make its voice by itself: nothing is spent on a line still being written.
// The title under it in the film stays for the whole line by itself: the voice sets the pace (lib/remotion/cutCore.mjs `story`), so a longer line keeps its title on longer once its voice is
// made (until then, by an estimate from its letters).
// On the OPENING TITLE'S scene and a CLOSING TITLE'S, what is typed is also the title the film shows, in Title Case (2026-11-25; `keep` below).
// `rows`: the film's scenes in order [{id, at, says (the narrator's line; '': the title is read as written), screen (the title's words), label, titleKey (the opening title's 'title',
// a closing title's sentence id, else null)}], `scene`: the id of the one the video is on,
// `onCutText(cutId, key, text, original[])`: the page's way of keeping a text of the cut, `stop()`: the video stops.
import {useCallback, useRef, useState} from 'react';
import {wrapVoice} from '@/lib/remotion/cutTitles.mjs';
import {cutWordsOf, setCutText} from '@/lib/remotion/cutWords.mjs';
import {titleOfScript} from '@/lib/remotion/cutCore.mjs';
import {madeVoiceOf} from '@/lib/remotion/cutVoice.mjs';
import {spokenOf, voiceHash} from '@/lib/remotion/efficiencyVoice.mjs';

const DEV = process.env.NODE_ENV !== 'production';
const flat = s => String(s ?? '').replace(/\s+/g, ' ').trim();

export default function StoryboardScriptBar({board, cut, plan, layout, edits, rows, scene, onCutText, stop, voicing = null}) {
  const index = Math.max(0, rows.findIndex(r => r.id === scene)), row = rows[index];
  const [made, setMade] = useState({}), [busy, setBusy] = useState(false), [error, setError] = useState('');
  const [draft, setDraft] = useState(null), draftRef = useRef(null); // what is being typed and not kept yet: {id, text}
  const run = useRef(0);
  const type = d => { draftRef.current = d; setDraft(d); };
  // THE BLUE LABEL OF THE SCENE, in a smaller box over the script's (the user, 2026-11-24: "add a way to change the blue title to top of video, something like a smaller text box
  // above the title text box above video"; written, NOT tested): the label the film shows at the left of the words for the scene the video is on (`row.label`; the opening
  // title and a closing title have none: no box). Retyped in place: Enter or a press elsewhere keeps it (the words' key '<id>:kicker' of the cut, as a double-click on the label
  // in the film; Title Case, as every text of a cut; emptied: the film's own label is back), Esc leaves it as it was
  const [lab, setLab] = useState(null), labRef = useRef(null); // the label being typed and not kept yet: {id, text}
  const typeLab = d => { labRef.current = d; setLab(d); };
  const keepLabel = () => {
    const d = labRef.current;
    if (!d) return;
    typeLab(null);
    const was = rows.find(r => r.id === d.id);
    if (!was || flat(d.text) === flat(was.label)) return;
    const key = was.labelKey ?? `${d.id}:kicker`; // (`labelKey`: the key-words telling has the scene's KEY WORDS in this box, '<id>:key': components/StoryboardRemotionCut.jsx `rows`)
    onCutText(cut.id, key, flat(d.text), [(plan.textOf(key)?.original ?? []).join(' ')]);
  };
  const onLabelKey = event => {
    event.stopPropagation();
    if (event.key === 'Escape') { event.preventDefault(); typeLab(null); event.currentTarget.blur(); }
    else if (event.key === 'Enter') { event.preventDefault(); event.currentTarget.blur(); }
  };

  // ElevenLabs makes the audio that is missing, for the words as they will be (the server makes the cut from them)
  // (`id`: the line the box is on. Once its voice is made the video is put a little before it, so Play says the whole new line: `voicing`, the film's, 2026-12-02)
  const generate = useCallback(async (words, id = null) => {
    if (!DEV) return;
    const mine = ++run.current;
    setBusy(true); setError('');
    voicing?.(id, 'start');
    let ok = false;
    try {
      const res = await fetch('/api/storyboard/voice', {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({board, layout, words})});
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || `The voice could not be made (${res.status}).`);
      if (run.current === mine) {
        setMade(m => ({...m, ...Object.fromEntries((out.lines ?? []).filter(l => l.ready).map(l => [l.id, {hash: voiceHash(l.text, plan.voiceKey)}]))}));
        if (out.missing?.length) setError('No ElevenLabs key on this machine (ELEVENLABS_API_KEY in ~/.secrets/taskmaverick.env): the voice is not made.'); else ok = true;
      }
    } catch (e) { if (run.current === mine) setError(e.message); }
    finally { if (run.current === mine) { setBusy(false); voicing?.(id, ok ? 'done' : 'failed'); } }
  }, [board, layout, voicing]);

  // what is typed is kept (in the board's file, by the page); -> the cut's words as they are then (null: nothing changed)
  // ON THE OPENING TITLE'S SCENE AND A CLOSING TITLE'S (`row.titleKey`; the user, 2026-11-25: the script box retyped on Risk & Liability's closing title, the film's title unchanged;
  // written, NOT tested) what is typed is ALSO THE TITLE: kept under the title's own key ('title', or the closing sentence's id) as the Titles tab and a double-click keep it,
  // Title Case and laid out by itself (lib/remotion/cutCore.mjs `titleOfScript`, `titleLines`: no full stop or comma at a line's end). The script's own line back (emptied, or
  // typed as the script has it): the film's own title back too. Every other scene: the narrator's line only.
  const keep = () => {
    const d = draftRef.current;
    if (!d) return null;
    type(null);
    const was = rows.find(r => r.id === d.id);
    if (!was || flat(d.text) === flat(was.says)) return null;
    const key = `${d.id}:voice`, text = wrapVoice(d.text), original = wrapVoice((plan.textOf(key)?.original ?? []).join(' '));
    onCutText(cut.id, key, text, [original]);
    let kept = setCutText(edits, cut.id, key, text, original);
    if (was.titleKey) {
      const own = plan.textOf(was.titleKey)?.original ?? [], back = !flat(text) || flat(text) === flat(original);
      const title = back ? '' : titleOfScript(d.text, own);
      onCutText(cut.id, was.titleKey, title, own);
      kept = setCutText(kept, cut.id, was.titleKey, title, own.join('\n'));
    }
    return cutWordsOf(kept, cut.id);
  };
  const voice = () => { const id = draftRef.current?.id ?? rows[index]?.id ?? null; generate(keep() ?? cutWordsOf(edits, cut.id), id); };
  const onKey = event => {
    event.stopPropagation();
    if (event.key === 'Escape') { event.preventDefault(); type(null); event.currentTarget.blur(); }
    else if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); voice(); }
    else if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); event.currentTarget.blur(); }
  };

  if (!row) return null;
  const typing = draft && draft.id === row.id, value = typing ? draft.text : row.says, changed = typing && flat(draft.text) !== flat(row.says);
  // its voice is made when audio for exactly what is said is known: from the file the cut has, or from what the server said it made
  const hash = voiceHash(spokenOf(row.says || row.screen), plan.voiceKey), ready = !changed && (made[row.id]?.hash === hash || madeVoiceOf(plan, layout)[row.id]?.hash === hash);
  const state = busy ? 'busy' : ready ? 'ready' : error ? 'error' : 'todo';
  const tip = busy ? 'Making the voice…' : ready ? 'The voice is made for these words' : error ? `${error} Press to try again.` : 'Make the voice for these words (Ctrl+Enter)';
  const labelled = row.label != null, labelValue = lab && lab.id === row.id ? lab.text : row.label ?? '';
  return <div className={`sb-av-script${labelled ? ' has-label' : ''}`} data-sb-ui="" onDoubleClick={e => e.stopPropagation()} onContextMenu={e => e.stopPropagation()}>
    {labelled && <input type="text" className="sb-av-script-label" spellCheck={false} value={labelValue} aria-label={`The blue label of scene ${index + 1}`}
      title="The blue label the film shows beside these words · Enter: keep · Esc: leave it" onFocus={stop} onChange={e => typeLab({id: row.id, text: e.target.value})} onBlur={keepLabel} onKeyDown={onLabelKey}/>}
    <textarea className="sb-av-script-text" rows={2} spellCheck={false} value={value} placeholder={`The narrator reads the title as it is written: “${row.screen}”`}
      aria-label={`What the narrator says for scene ${index + 1}: ${row.screen}`} title={`What the narrator says while the film shows “${row.screen}” · Enter: keep · Ctrl+Enter: keep and make the voice · Esc: leave it`}
      onFocus={stop} onChange={e => type({id: row.id, text: e.target.value})} onBlur={keep} onKeyDown={onKey}/>
    {DEV && <button type="button" className={`sb-av-script-go is-${state}`} onMouseDown={e => e.preventDefault()} onClick={voice} disabled={busy || ready} title={tip} aria-label={tip}>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
    </button>}
  </div>;
}
