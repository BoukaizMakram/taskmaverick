"""WHERE EACH WORD OF A VOICE LINE REALLY FALLS IN ITS AUDIO (the user, 2026-12-02: "fix timing in first video").

    python scripts/align-voice.py <folder of mp3s> <out.json> [id,id,...]

Run by scripts/align-voice.mjs, which turns what is heard here into the words of each line and keeps them in the voice manifest (lib/remotion/cutVoiceAudio.mjs, `words`).

Whisper's word times are good inside a stretch of speech and WRONG round a pause: a word after a silence is given a start somewhere in that silence (Training Innovation's
"... on a daily, [pause] weekly, [pause] and monthly basis": "weekly" was heard 0.8 s early, "and" 0.9 s). So each file is first cut at its silences (the same measure as the
maker's: under -35 dB for 0.18 s) and each stretch of speech is transcribed BY ITSELF: a word is then always inside its own stretch, and a stretch starts exactly where the
sound does.

-> {id: {duration, chunks: [[from, to], ...], words: [[word, from, to, chunk], ...]}}  (seconds from the audio's start)

Needs faster-whisper (pip install faster-whisper); a GPU is used when there is one.
"""
import os, sys, site, glob, json
import numpy as np

folder, out = sys.argv[1], sys.argv[2]
only = set(sys.argv[3].split(',')) if len(sys.argv) > 3 and sys.argv[3] else None
for base in site.getsitepackages() + [site.getusersitepackages()]:
    for d in glob.glob(os.path.join(base, 'nvidia', '*', 'bin')):
        try:
            os.add_dll_directory(d)
            os.environ['PATH'] = d + os.pathsep + os.environ['PATH']
        except Exception:
            pass
from faster_whisper import WhisperModel
from faster_whisper.audio import decode_audio

SR, FRAME, QUIET, PAD = 16000, 0.01, 0.18, 0.12
THRESHOLD = 10 ** (-35 / 20)

def stretches(x):
    """the stretches of speech of a file: what is between two silences (a silence: every sample under the threshold for QUIET s)"""
    win = int(SR * FRAME)
    n = len(x) // win
    if n == 0:
        return []
    loud = np.abs(x[:n * win]).reshape(n, win).max(axis=1) >= THRESHOLD
    need, res, start, quiet = int(round(QUIET / FRAME)), [], None, 0
    for i, on in enumerate(loud):
        if on:
            if start is None:
                start = i
            quiet = 0
        elif start is not None:
            quiet += 1
            if quiet >= need:
                res.append([start * FRAME, (i - quiet + 1) * FRAME])
                start, quiet = None, 0
    if start is not None:
        res.append([start * FRAME, (n - quiet) * FRAME])
    return [[round(a, 3), round(b, 3)] for a, b in res if b - a >= 0.05]

try:
    model = WhisperModel('large-v3', device='cuda', compute_type='float16')
    print('cuda', flush=True)
except Exception as e:
    print('no cuda:', e, flush=True)
    model = WhisperModel('medium', device='cpu', compute_type='int8')

res = {}
for path in sorted(glob.glob(os.path.join(folder, '*.mp3'))):
    name = os.path.splitext(os.path.basename(path))[0]
    if only and name not in only:
        continue
    x = decode_audio(path, sampling_rate=SR)
    duration, chunks, words = len(x) / SR, stretches(x), []
    for k, (a, b) in enumerate(chunks):
        lo = max(0.0, a - PAD)
        piece = x[int(lo * SR):int(min(duration, b + PAD) * SR)]
        segments, _ = model.transcribe(piece, language='en', word_timestamps=True, vad_filter=False, beam_size=5, condition_on_previous_text=False, no_speech_threshold=1.0)
        for s in segments:
            for w in (s.words or []):
                f, t = min(b, max(a, lo + w.start)), min(b, max(a, lo + w.end))
                words.append([w.word.strip(), round(f, 3), round(max(f, t), 3), k])
    res[name] = {'duration': round(duration, 3), 'chunks': chunks, 'words': words}
    print(name, round(duration, 2), len(chunks), 'stretches', len(words), 'words', flush=True)
json.dump(res, open(out, 'w', encoding='utf-8'), ensure_ascii=False)
print('done')
