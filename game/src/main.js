// Ladder Rush: the page's bootstrap. Reads ?seed= and ?shot= from the URL,
// builds a fresh game, stages a screenshot scene when asked, and runs the
// one-second clock while a ladder is in play.
import { createGame, tick } from './game.js';
import { mulberry32 } from './random.js';
import { render, tickTimer } from './render.js';
import { wireInput } from './input.js';
import { createAudio, enableAudio } from './audio.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') || 7);
const shot = params.get('shot') || '';

const game = createGame(seed);
const rng = mulberry32(seed);
const draft = { value: '' };
const audio = createAudio();

if (shot) {
  stageShot(shot, game, rng);
} else {
  game.screen = 'title';
}

render(game, draft);
wireInput(game, rng, draft, audio);

document.addEventListener('pointerdown', () => enableAudio(audio), { once: true });
document.addEventListener('keydown', () => enableAudio(audio), { once: true });

// One-second clock: only while a ladder is live and no scene is staged.
let last = performance.now();
function frame(now) {
  const dt = (now - last) / 1000;
  last = now;
  if (!shot && game.screen === 'play' && !game.pendingAdvance) {
    const before = Math.ceil(game.secondsLeft);
    tick(game, dt);
    if (Math.ceil(game.secondsLeft) !== before) tickTimer(game);
    if (game.pendingAdvance) render(game, draft);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
