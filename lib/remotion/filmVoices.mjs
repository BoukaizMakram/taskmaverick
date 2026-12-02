// THE NARRATOR OF EACH FILM THAT HAS ONE OF ITS OWN: {<a cut's voice key>: {id, name, model, settings}} (lib/remotion/efficiencyVoice.mjs `voiceFor`: every other film has the
// films' voice). WRITTEN BY THE PAGE: the Voices list of the inspector (components/StoryboardAllVideos.jsx; app/api/storyboard/voice-use/route.js; the user, 2026-12-02: "make it
// possible to choose and use it for next generations") rewrites this file when a voice is chosen for a film. By hand: keep it one JSON object after `=`.
export const FILM_VOICES = {
  "MT-Cut": {"id": "ijbjxuucMt4vnA0kA9IO", "name": "Marie", "model": "eleven_multilingual_v2", "settings": {"stability": 0.4, "similarity_boost": 0.75, "style": 0.35, "use_speaker_boost": true}},
  "MT-Cut-Narrator": {"id": "ijbjxuucMt4vnA0kA9IO", "name": "Marie", "model": "eleven_multilingual_v2", "settings": {"stability": 0.4, "similarity_boost": 0.75, "style": 0.35, "use_speaker_boost": true}}
};
