// Ladder Rush: the screenshot scenes behind ?shot=start|play|end. Each one
// plays the real rules forward from a fresh game for a fixed script, so the
// frame is what a short game really looks like and the same seed always gives
// the same frame. No timer runs in a scene: the clock is staged, not live.
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, advance, startGame, submitGuess } from './game.js';
import { shortestPath } from './words.js';

/**
 * Set `game` to the named scene (start, play or end; any other name is
 * start) and return the screen to show.
 */
export function stageShot(name, game, rng) {
  if (name !== 'play' && name !== 'end') {
    game.screen = SCREEN_TITLE;
    return SCREEN_TITLE;
  }
  startGame(game, rng);
  if (name === 'play') {
    // Climb two rungs of the first ladder along a shortest path, and stage
    // the clock mid-ladder: the chain, the feedback and the timer all show.
    climbAlong(game, 2);
    game.secondsLeft = 47;
    return SCREEN_PLAY;
  }
  // End: solve all five ladders the short way, with a plausible clock each
  // time, so the results screen shows a real finished game.
  while (!game.over) {
    const ladder = game.ladder;
    while (game.current !== ladder.target && !game.pendingAdvance) {
      const path = shortestPath(game.current, ladder.target);
      if (!path || path.length < 2) break;
      if (path.length === 2) game.secondsLeft = 23 + (game.ladderIndex % 3) * 7;
      submitGuess(game, path[1]);
    }
    advance(game);
  }
  return SCREEN_OVER;
}

/** Climb `n` rungs along a shortest path from the current word. */
function climbAlong(game, n) {
  for (let i = 0; i < n; i += 1) {
    const path = shortestPath(game.current, game.ladder.target);
    if (!path || path.length < 2) break;
    submitGuess(game, path[1]);
  }
}
