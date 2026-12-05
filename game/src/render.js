// Ladder Rush: what the player sees. The whole screen is plain DOM, rebuilt
// from the game state after every move, so the screenshots are exactly what
// a person plays: title with the rules, a ladder in progress with the chain
// and the feedback, and the end of a game with the score and rank.
import {
  HINT_COST,
  LADDER_PLAN,
  SWAP_COST,
  streakMultiplier,
} from './config.js';
import { FEEDBACK_BAD, FEEDBACK_OK, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, secondsLeft } from './game.js';

export function render(game, draft) {
  const app = document.getElementById('app');
  if (game.screen === SCREEN_TITLE) app.innerHTML = titleHtml(game);
  else if (game.screen === SCREEN_PLAY) app.innerHTML = playHtml(game, draft);
  else app.innerHTML = overHtml(game);
  wireInput(game, draft);
}

/** Update only the timer readout between full renders. */
export function tickTimer(game) {
  const clock = document.getElementById('clock');
  if (clock) clock.textContent = clockText(game);
  const bar = document.getElementById('timebar');
  if (bar && game.ladder) {
    bar.style.width = `${Math.max(0, (game.secondsLeft / game.ladder.seconds) * 100)}%`;
    bar.className = `timebar-fill${game.secondsLeft <= 10 ? ' low' : ''}`;
  }
}

function clockText(game) {
  const s = secondsLeft(game);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function titleHtml() {
  return `
  <div class="screen title-screen">
    <div class="masthead">
      <h1>LADDER RUSH</h1>
      <p class="tagline">Race the clock, one letter at a time.</p>
    </div>
    <div class="panel howto">
      <h2>HOW TO PLAY</h2>
      <ol>
        <li>Climb from the <b>start word</b> to the <b>target word</b>: change exactly <b>one letter</b> per step, and every step must be a real word.</li>
        <li>Five ladders a game, words grow from 3 to 5 letters. Beat the clock on each one.</li>
        <li>The <b class="gold">★ golden rung</b> of every ladder pays double. Solve ladders in a row and a <b>streak multiplier</b> grows: x1.25, x1.5, x2.</li>
        <li><b>HINT</b> shows a valid next word (-${HINT_COST} pts). <b>SWAP</b>: tap two neighbouring letters to trade places, once per ladder (-${SWAP_COST} pts, must still be a word).</li>
      </ol>
      <p class="controls"><b>Controls:</b> type a word + Enter to climb · H for a hint · click two neighbour tiles to swap · every guess is checked against the game's own wordbook.</p>
      <p class="twist">The twist: a ladder is a race, not a puzzle — the clock, the golden rung and the one swap per ladder turn a word chain into a sprint.</p>
    </div>
    <button class="big-btn" data-action="start">START CLIMBING</button>
    <p class="foot">5 ladders · no network · words from the game's own book · a fresh deal every game</p>
  </div>`;
}

function tiles(word, extraClass = '') {
  return `<div class="tiles ${extraClass}">${[...word].map((ch, i) => `<span class="tile" data-tile="${i}">${esc(ch.toUpperCase())}</span>`).join('')}</div>`;
}

function playHtml(game, draft) {
  const ladder = game.ladder;
  const mult = streakMultiplier(game.streak);
  const chainRows = game.chain.map((word, index) => {
    const rung = index; // 0 is the start word
    const isGolden = rung === ladder.golden && rung > 0;
    const isCurrent = word === game.current;
    return `<div class="chain-row${isCurrent ? ' current' : ''}${isGolden ? ' golden' : ''}">
      <span class="rung-no">${rung === 0 ? 'START' : `RUNG ${rung}`}</span>
      ${tiles(word)}
      ${isGolden ? '<span class="star">★ GOLDEN x2</span>' : ''}
      ${isCurrent ? '<span class="here">YOU ARE HERE</span>' : ''}
    </div>`;
  }).join('');
  const msgClass = game.messageKind === FEEDBACK_OK ? 'msg ok' : game.messageKind === FEEDBACK_BAD ? 'msg bad' : 'msg info';
  return `
  <div class="screen play-screen">
    <div class="topbar">
      <span>LADDER ${game.ladderIndex + 1} / ${LADDER_PLAN.length}</span>
      <span>SCORE <b>${game.score}</b></span>
      <span>STREAK <b>x${mult}</b></span>
      <span class="clock" id="clock">${clockText(game)}</span>
    </div>
    <div class="timebar"><div class="timebar-fill" id="timebar" style="width:${Math.max(0, (game.secondsLeft / ladder.seconds) * 100)}%"></div></div>
    <div class="target">
      <span class="target-word">${ladder.start.toUpperCase()}</span>
      <span class="arrow">→</span>
      <span class="target-word goal">${ladder.target.toUpperCase()}</span>
      <span class="par">par ${ladder.par} steps · golden rung ${ladder.golden}</span>
    </div>
    <div class="chain">${chainRows}</div>
    <div class="current-row">
      ${tiles(game.current, 'current-tiles')}
      <span class="swap-note">${game.swapUsed ? 'swap used' : 'tap 2 neighbour tiles to swap'}</span>
    </div>
    <div class="input-row">
      <input id="guess" type="text" maxlength="${ladder.len}" autocomplete="off" autocapitalize="off" spellcheck="false"
        placeholder="${'_'.repeat(ladder.len)}" value="${esc(draft.value)}" />
      <button class="btn" data-action="climb">CLIMB ⏎</button>
      <button class="btn" data-action="hint">HINT -${HINT_COST}</button>
    </div>
    ${game.hintWord ? `<p class="hint-line">Hint: <b>${game.hintWord.toUpperCase()}</b> is a valid next word.</p>` : ''}
    <p class="${msgClass}">${esc(game.message)}</p>
    ${game.pendingAdvance ? `<button class="big-btn" data-action="advance">${game.over ? 'SEE RESULTS' : 'NEXT LADDER →'}</button>` : ''}
  </div>`;
}

function overHtml(game) {
  const rungs = game.ladders.reduce((n, ladder) => n + ladder.par, 0);
  return `
  <div class="screen over-screen">
    <h1>${game.solved === game.ladders.length ? 'CLEAN SWEEP!' : 'GAME OVER'}</h1>
    <p class="rank">${game.rank}</p>
    <p class="final-score">${game.score} <span>points</span></p>
    <div class="stats">
      <div><span class="stat-no">${game.solved} / ${game.ladders.length}</span><span class="stat-label">ladders solved</span></div>
      <div><span class="stat-no">${game.bestStreak}</span><span class="stat-label">best streak</span></div>
      <div><span class="stat-no">${game.failed}</span><span class="stat-label">ladders lost</span></div>
      <div><span class="stat-no">${rungs}</span><span class="stat-label">par steps in all</span></div>
    </div>
    <p class="over-note">Five ladders, one letter at a time — the golden rung and the single swap decide the sprint. A fresh deal every game.</p>
    <button class="big-btn" data-action="restart">PLAY AGAIN</button>
  </div>`;
}

/** Focus the guess box and keep the draft text the player typed. */
function wireInput(game, draft) {
  const input = document.getElementById('guess');
  if (input && game.screen === SCREEN_PLAY && !game.pendingAdvance) {
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }
  if (input) input.addEventListener('input', () => { draft.value = input.value; });
}
