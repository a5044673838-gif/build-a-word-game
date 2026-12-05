// Ladder Rush: sounds, synthesised with WebAudio — no audio files, no
// network. Silent until the player's first click or keypress (browsers keep
// audio suspended before a gesture), and silent in screenshot scenes.
export function createAudio() {
  return { ctx: null, enabled: false };
}

export function enableAudio(audio) {
  if (audio.enabled) return;
  try {
    const Ctx = window.AudioContext ?? window.webkitAudioContext;
    if (!Ctx) return;
    audio.ctx = new Ctx();
    audio.enabled = true;
  } catch {
    // No audio on this browser: the game plays on silently.
  }
}

function blip(audio, freq, ms, type = 'sine', gain = 0.08) {
  if (!audio.enabled || !audio.ctx) return;
  try {
    const t = audio.ctx.currentTime;
    const osc = audio.ctx.createOscillator();
    const amp = audio.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    amp.gain.setValueAtTime(gain, t);
    amp.gain.exponentialRampToValueAtTime(0.001, t + ms / 1000);
    osc.connect(amp);
    amp.connect(audio.ctx.destination);
    osc.start(t);
    osc.stop(t + ms / 1000);
  } catch {
    // A failed blip never stops the game.
  }
}

export function playGood(audio) {
  blip(audio, 660, 90);
  setTimeout(() => blip(audio, 880, 120), 70);
}

export function playBad(audio) {
  blip(audio, 160, 160, 'square', 0.05);
}

export function playWin(audio) {
  [523, 659, 784, 1047].forEach((freq, i) => {
    setTimeout(() => blip(audio, freq, 160), i * 110);
  });
}
