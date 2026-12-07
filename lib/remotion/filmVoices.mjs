// THE NARRATOR OF EACH FILM THAT HAS ONE OF ITS OWN: {<a cut's voice key>: {id, name, model, settings}} (lib/remotion/efficiencyVoice.mjs `voiceFor`: every other film has the
// films' voice). WRITTEN BY THE PAGE: the Voices list of the inspector (components/StoryboardAllVideos.jsx; app/api/storyboard/voice-use/route.js; the user, 2026-12-02: "make it
// possible to choose and use it for next generations") rewrites this file when a voice is chosen for a film. By hand: keep it one JSON object after `=`.
// THE FILMS' VOICE: who says every film that has no narrator of its own below (the user, 2026-12-03: "use Marie as the voice for all the videos for now on"; she had been
// chosen for Training Innovation on the page, with these settings: the films sound as her sample did). It was the demos' voice (efficiencyVoice.mjs `VOICE_ID`, Mike
// Mercer), which the demos keep. To change the voice of ALL the films: this object, then `npm run gen:voice` for every telling (the lines made in another voice are silent
// until they are made again: `voiceHash`). It stands BEFORE `FILM_VOICES` on purpose: the page rewrites the file from that line on and keeps what is over it.
export const FILMS_VOICE = {"id": "ijbjxuucMt4vnA0kA9IO", "name": "Marie", "model": "eleven_multilingual_v2", "settings": {"stability": 0.4, "similarity_boost": 0.75, "style": 0.35, "use_speaker_boost": true}};
export const FILM_VOICES = {
};
