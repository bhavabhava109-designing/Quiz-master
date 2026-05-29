// voiceHost.js — AI Roast Host using Web Speech API
// Female & Male voice support with funny, sarcastic commentary

/* ── Roast messages ────────────────────────────────────────────── */
const VOICE_MESSAGES = {
  correct: [
    "Oh darling, you actually got that right! Colour me impressed — slightly.",
    "Correct! Honestly I expected worse from you. Well done, I guess.",
    "Yes! That's the right answer! Are you cheating, sweetheart? It was a little too fast.",
    "Boom! Correct! Your brain is working today — what a rare occasion!",
    "Right answer! The universe is slightly less disappointed in you. For now.",
    "Correct! Mark this day — it may not happen again, but treasure it while it lasts!",
    "Oh wow, you're actually smart! Who would have thought?",
    "Nailed it! Your ancestors would be proud. Some of them, anyway.",
    "Correct! Keep this up and I might — MIGHT — give you a proper compliment.",
    "Perfect! Someone's been studying… or got incredibly lucky. Either way!",
  ],
  wrong: [
    "WRONG! Honey, even my goldfish could've done better. And she's very small.",
    "Oh no no no. That was BAD. Like, genuinely bad. Have you considered a new hobby?",
    "Incorrect! That answer physically hurt me. Are you okay up there?",
    "YIKES! Wrong! I've seen smarter choices from a magic 8-ball, sweetheart.",
    "Nope, not even close! Did you just guess randomly? Actually, don't answer that.",
    "Wrong! Oh sweetie, that's embarrassing. I'm embarrassed on your behalf.",
    "Incorrect! But hey, at least you're consistently… something. I'm not sure what.",
    "Oh dear, so wrong! The correct answer is to go sit quietly for a moment.",
    "Wrong! Even autocorrect would've saved you there. Why didn't you let it?",
    "WRONG! You just lost XP AND my respect. Both are hard to get back.",
  ],
  streak3: [
    "Three in a row! Are you a secret genius, or did you just find a cheat sheet?",
    "Triple streak! I'm starting to suspect you might actually know things!",
    "Three correct! Okay, okay — I'm impressed. Just a little. Don't get cocky.",
  ],
  streak5: [
    "FIVE in a row?! Okay, I fully admit it — you're actually brilliant. There, I said it.",
    "Five streak! At this point you're just showing off, and honestly? I love it.",
    "FIVE CORRECT STREAK! I hereby officially recognise your magnificent knowledge. Bravo!",
  ],
  timeout: [
    "Time's up, gorgeous! You thought SO hard and still nothing? That's rough.",
    "TIMEOUT! Maybe next time try thinking BEFORE the clock hits zero, hmm?",
    "Time expired! That's okay — thinking is totally overrated anyway.",
    "You ran out of time! The question wasn't THAT hard, was it, love?",
  ],
  start: [
    "Welcome, challenger! I hope you're smarter than you look. Let's find out, shall we?",
    "Alright honey, the quiz begins! Try not to embarrass yourself too terribly.",
    "Let's see what you're made of! Probably disappointment, but I'm here to verify.",
    "Game on! Legends have attempted this quiz. You are not a legend. Yet. Prove me wrong.",
  ],
  result_great: [
    "Outstanding performance! I can't believe I'm saying this — but well done, truly.",
    "Incredible score! You've actually earned my respect. Please don't waste it.",
    "AMAZING result! I bow to your intellect. Begrudgingly, but genuinely.",
  ],
  result_ok: [
    "Not bad! Average, but not terrible. The bar is low — and you cleared it!",
    "Decent result! You're solidly mediocre, and honestly? That's totally fine.",
    "Middle of the road! You're neither a disaster nor a genius. Just… fine.",
  ],
  result_bad: [
    "Oof, that score is rough, darling. But hey, you finished! Participation counts!",
    "That was… a performance. Not a GOOD one, but a performance nonetheless.",
    "Low score, but don't worry — rock bottom is simply the foundation you build from!",
  ],
};

/* ── Preferred voice name lists ── */
const FEMALE_VOICE_NAMES = [
  'Google UK English Female',
  'Microsoft Zira - English (United States)',
  'Microsoft Zira Desktop',
  'Microsoft Hazel - English (Great Britain)',
  'Samantha',
  'Karen',
  'Moira',
  'Tessa',
  'Fiona',
  'Victoria',
  'Google US English',   // fallback — often female in Chrome
];

const MALE_VOICE_NAMES = [
  'Google UK English Male',
  'Microsoft David - English (United States)',
  'Microsoft David Desktop',
  'Microsoft Mark - English (United States)',
  'Alex',
  'Daniel',
  'Fred',
  'Oliver',
  'Tom',
  'Arthur',
];

/* ── State ─────────────────────────────────────────────────────── */
let synth   = null;
let enabled = true;
let volume  = 0.88;
let rate    = 1.05;
let pitch   = 1.15;       // slightly higher for female feel by default
let gender  = 'female';   // 'female' | 'male' | 'auto'
let voices  = [];

/* ── Init ───────────────────────────────────────────────────────── */
function init() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return false;
  synth = window.speechSynthesis;
  const load = () => { voices = synth.getVoices(); };
  load();
  if (voices.length === 0) synth.addEventListener('voiceschanged', load);
  return true;
}

/* ── Voice selection ────────────────────────────────────────────── */
function getVoiceByGender() {
  if (!voices.length) return null;

  const preferred = gender === 'female' ? FEMALE_VOICE_NAMES
                  : gender === 'male'   ? MALE_VOICE_NAMES
                  : [...FEMALE_VOICE_NAMES, ...MALE_VOICE_NAMES];

  // Try exact name match first
  for (const name of preferred) {
    const v = voices.find(v => v.name === name);
    if (v) return v;
  }

  // Fall back: filter by lang + name contains gender keyword
  const enVoices = voices.filter(v => v.lang?.startsWith('en'));

  if (gender === 'female') {
    const f = enVoices.find(v => /female|woman|girl|zira|samantha|karen/i.test(v.name));
    if (f) return f;
  }
  if (gender === 'male') {
    const m = enVoices.find(v => /male|man|david|alex|daniel/i.test(v.name));
    if (m) return m;
  }

  return enVoices[0] || voices[0] || null;
}

/* ── Pitch auto-adjust per gender ────────────────────────────────── */
function getPitch() {
  if (gender === 'female') return Math.max(pitch, 1.1);
  if (gender === 'male')   return Math.min(pitch, 0.95);
  return pitch;
}

function getRate() {
  if (gender === 'female') return rate;
  if (gender === 'male')   return rate * 0.96; // slightly slower for male
  return rate;
}

/* ── Core speak ──────────────────────────────────────────────────── */
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

export function speak(type, options = {}) {
  if (!enabled) return;
  if (!synth && !init()) return;

  const text = options.text || pick(VOICE_MESSAGES[type] || ['…']);
  synth.cancel();

  const utt  = new SpeechSynthesisUtterance(text);
  utt.volume = volume;
  utt.rate   = options.rate  ?? getRate();
  utt.pitch  = options.pitch ?? getPitch();

  const voice = getVoiceByGender();
  if (voice) utt.voice = voice;

  // small delay so cancel() finishes
  setTimeout(() => { try { synth.speak(utt); } catch(e) { /* ignore */ } }, 130);
}

/* ── Exports ─────────────────────────────────────────────────────── */
export function setVoiceEnabled(val)  { enabled = val; if (!val && synth) synth.cancel(); }
export function setVoiceVolume(val)   { volume  = val; }
export function setVoiceRate(val)     { rate    = val; }
export function setVoicePitch(val)    { pitch   = val; }
export function setVoiceGender(val)   { gender  = val; }
export function getVoiceEnabled()     { return enabled; }
export function getVoiceVolume()      { return volume; }
export function getVoiceGender()      { return gender; }
export function stopSpeaking()        { if (synth) synth.cancel(); }
export function initVoice()           { return init(); }

/** Returns the list of available English voices with gender hints */
export function getAvailableVoices() {
  if (!synth && !init()) return [];
  return voices
    .filter(v => v.lang?.startsWith('en'))
    .map(v => ({
      name:   v.name,
      lang:   v.lang,
      local:  v.localService,
      gender: /female|woman|girl|zira|samantha|karen|moira|tessa|fiona|victoria/i.test(v.name)
              ? 'female'
              : /male|man|david|alex|daniel|fred|oliver|tom|arthur/i.test(v.name)
              ? 'male'
              : 'unknown',
    }));
}
