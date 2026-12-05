// Ladder Rush: keyboard and mouse. Clicks are delegated from #app so a
// fresh render never drops a handler: buttons by data-action, letter tiles
// by data-tile (two neighbouring tiles swap). Typing goes to the guess box;
// Enter climbs, H asks for a hint.
import { SCREEN_PLAY, advance, startGame, submitGuess, swapLetters, useHint } from './game.js';
import { render } from './render.js';
import { playBad, playGood, playWin } from './audio.js';

export function wireInput(game, rng, draft, audio) {
  const app = document.getElementById('app');

  app.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (button) {
      handleAction(game, rng, draft, audio, button.dataset.action);
      return;
    }
    const tile = event.target.closest('[data-tile]');
    if (tile && game.screen === SCREEN_PLAY && !game.pendingAdvance) {
      handleTile(game, draft, audio, Number(tile.dataset.tile));
    }
  });

  app.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target.id === 'guess') {
      event.preventDefault();
      const moved = submitGuess(game, event.target.value);
      if (moved) playGood(audio);
      else playBad(audio);
      draft.value = '';
      render(game, draft);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (game.screen !== SCREEN_PLAY || game.pendingAdvance) return;
    if (event.target && event.target.id === 'guess') return; // the box has it
    if (event.key === 'h' || event.key === 'H') {
      useHint(game);
      render(game, draft);
    }
  });
}

let selectedTile = -1;

function handleTile(game, draft, audio, index) {
  if (selectedTile === -1) {
    selectedTile = index;
    document.querySelectorAll('.current-tiles .tile').forEach((el, i) => {
      el.classList.toggle('selected', i === index);
    });
    return;
  }
  const first = selectedTile;
  selectedTile = -1;
  if (first === index) {
    render(game, draft);
    return;
  }
  const moved = swapLetters(game, first, index);
  if (moved) playGood(audio);
  else playBad(audio);
  render(game, draft);
}

function handleAction(game, rng, draft, audio, action) {
  if (action === 'start' || action === 'restart') {
    startGame(game, rng);
    draft.value = '';
    selectedTile = -1;
    render(game, draft);
    return;
  }
  if (game.screen !== SCREEN_PLAY) return;
  if (action === 'climb') {
    const input = document.getElementById('guess');
    const moved = submitGuess(game, input ? input.value : '');
    if (moved) playGood(audio);
    else playBad(audio);
    draft.value = '';
    render(game, draft);
  } else if (action === 'hint') {
    useHint(game);
    render(game, draft);
  } else if (action === 'advance') {
    advance(game);
    if (game.screen === 'over') playWin(audio);
    draft.value = '';
    selectedTile = -1;
    render(game, draft);
  }
}
