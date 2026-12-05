// Ladder Rush: the game itself. Everything the game simulates lives here
// and nowhere else, so the screenshot scenes can play it forward exactly as
// a person would: same guesses, same scores, same timer.
//
// The game: five word ladders. Each ladder gives a start word and a target
// word; change exactly one letter per step, each step a real word from the
// wordbook, until you reach the target. The twist: one rung of every ladder
// is golden and pays double, and once per ladder you may SWAP two neighbouring
// letters of your word instead of changing one (a swap costs points and must
// still land on a real word). Hints show a valid next word and cost points.
// Solve ladders in a row and a streak multiplier grows.
import {
  HINT_COST,
  LADDER_PLAN,
  RUNG_POINTS,
  SWAP_COST,
  SWAP_POINTS,
  TIME_BONUS_PER_SECOND,
  rankFor,
  streakMultiplier,
} from './config.js';
import { LADDERS } from './ladders.js';
import { shuffle } from './random.js';
import { WORD_SET, shortestPath } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

export const FEEDBACK_OK = 'ok';
export const FEEDBACK_BAD = 'bad';
export const FEEDBACK_INFO = 'info';

/** How many letters differ between two words of the same length. */
export function letterDiff(a, b) {
  let n = 0;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) n += 1;
  }
  return n;
}

export function createGame(seed) {
  return {
    seed,
    screen: SCREEN_TITLE,
    score: 0,
    streak: 0,
    bestStreak: 0,
    solved: 0,
    failed: 0,
    ladders: [],
    ladderIndex: -1,
    ladder: null, // { start, target, par, golden, len, seconds }
    chain: [], // words climbed so far, start first
    current: '',
    secondsLeft: 0,
    swapUsed: false,
    hintWord: '',
    message: '',
    messageKind: FEEDBACK_INFO,
    rungPoints: 0, // points banked on this ladder before the streak bonus
    pendingAdvance: false,
    over: false,
    rank: '',
  };
}

/** Deal five fresh ladders from the wordbook for this seed. */
export function startGame(game, rng) {
  const picked = [];
  game.ladders = LADDER_PLAN.map((plan) => {
    const pool = shuffle(rng, LADDERS[plan.len]);
    const ladder = pool.find((entry) => !picked.some((used) => used.start === entry.start && used.target === entry.target))
      ?? pool[0];
    const dealt = { ...ladder, len: plan.len, seconds: plan.seconds };
    picked.push(dealt);
    return dealt;
  });
  game.score = 0;
  game.streak = 0;
  game.bestStreak = 0;
  game.solved = 0;
  game.failed = 0;
  game.ladderIndex = -1;
  game.over = false;
  game.rank = '';
  nextLadder(game);
  game.screen = SCREEN_PLAY;
  return game;
}

function nextLadder(game) {
  game.ladderIndex += 1;
  if (game.ladderIndex >= game.ladders.length) {
    game.over = true;
    game.screen = SCREEN_OVER;
    game.rank = rankFor(game.score);
    return;
  }
  game.ladder = game.ladders[game.ladderIndex];
  game.chain = [game.ladder.start];
  game.current = game.ladder.start;
  game.secondsLeft = game.ladder.seconds;
  game.swapUsed = false;
  game.hintWord = '';
  game.rungPoints = 0;
  game.message = `Ladder ${game.ladderIndex + 1} of ${game.ladders.length}: climb from ${game.ladder.start.toUpperCase()} to ${game.ladder.target.toUpperCase()} in ${game.ladder.par} steps or fewer.`;
  game.messageKind = FEEDBACK_INFO;
}

/** Check a typed guess; returns true when it moves the player. */
export function submitGuess(game, raw) {
  if (game.screen !== SCREEN_PLAY || game.over) return false;
  const word = raw.trim().toLowerCase();
  const len = game.ladder.len;
  if (word.length !== len) {
    setMessage(game, `That word must be ${len} letters long.`, FEEDBACK_BAD);
    return false;
  }
  if (word === game.current) {
    setMessage(game, 'That is the word you are standing on.', FEEDBACK_BAD);
    return false;
  }
  if (letterDiff(word, game.current) !== 1) {
    setMessage(game, 'Change exactly ONE letter.', FEEDBACK_BAD);
    return false;
  }
  if (!WORD_SET[len].has(word)) {
    setMessage(game, `"${word.toUpperCase()}" is not in the wordbook.`, FEEDBACK_BAD);
    return false;
  }
  climb(game, word, RUNG_POINTS, false);
  return true;
}

/** A valid climb: record the word, pay the rung, check for the target. */
function climb(game, word, points, isSwap) {
  game.chain.push(word);
  game.current = word;
  game.hintWord = '';
  const rungNumber = game.chain.length - 1;
  const golden = rungNumber === game.ladder.golden;
  const paid = golden ? points * 2 : points;
  game.rungPoints += paid;
  game.score += paid; // rungs pay at once; the streak bonus lands on solve
  if (word === game.ladder.target) {
    solveLadder(game);
    return;
  }
  setMessage(
    game,
    golden
      ? `Golden rung! ${word.toUpperCase()} +${paid}`
      : `${isSwap ? 'Swapped' : 'Climbed'} to ${word.toUpperCase()} +${paid}`,
    FEEDBACK_OK,
  );
}

/** Swap two neighbouring letters of the current word (once per ladder). */
export function swapLetters(game, i, j) {
  if (game.screen !== SCREEN_PLAY || game.over) return false;
  if (game.swapUsed) {
    setMessage(game, 'Swap already used on this ladder.', FEEDBACK_BAD);
    return false;
  }
  if (Math.abs(i - j) !== 1 || i < 0 || j < 0 || i >= game.current.length || j >= game.current.length) {
    setMessage(game, 'Tap two neighbouring letters to swap them.', FEEDBACK_BAD);
    return false;
  }
  const letters = game.current.split('');
  [letters[i], letters[j]] = [letters[j], letters[i]];
  const word = letters.join('');
  if (word === game.current || !WORD_SET[game.ladder.len].has(word)) {
    setMessage(game, `Swapping those letters makes "${word.toUpperCase()}", which is not a word.`, FEEDBACK_BAD);
    return false;
  }
  game.swapUsed = true;
  game.score = Math.max(0, game.score - SWAP_COST);
  climb(game, word, SWAP_POINTS, true);
  return true;
}

/** A hint: show a valid next word toward the target (costs points). */
export function useHint(game) {
  if (game.screen !== SCREEN_PLAY || game.over) return false;
  const path = shortestPath(game.current, game.ladder.target);
  if (!path || path.length < 2) {
    setMessage(game, 'No hint: you are already there.', FEEDBACK_BAD);
    return false;
  }
  game.score = Math.max(0, game.score - HINT_COST);
  game.hintWord = path[1];
  setMessage(game, `Hint (-${HINT_COST}): try ${path[1].toUpperCase()} next.`, FEEDBACK_INFO);
  return true;
}

/** The target is reached: bank the streak bonus on the ladder's points. */
function solveLadder(game) {
  const timeBonus = Math.round(game.secondsLeft) * TIME_BONUS_PER_SECOND;
  const mult = streakMultiplier(game.streak);
  const total = Math.round((game.rungPoints + timeBonus) * mult);
  game.score += total - game.rungPoints; // rungs already paid; add the rest
  game.solved += 1;
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  setMessage(
    game,
    `Solved! ${game.ladder.target.toUpperCase()} in ${game.chain.length - 1} steps. Ladder worth ${total} (rungs ${game.rungPoints} + time ${timeBonus}, streak x${mult})`,
    FEEDBACK_OK,
  );
  // The render shows this message before the next ladder appears.
  game.pendingAdvance = true;
}

/** Move on after a solved or failed ladder. */
export function advance(game) {
  if (!game.pendingAdvance && game.secondsLeft > 0) return;
  game.pendingAdvance = false;
  nextLadder(game);
}

/** One second of play time passes. */
export function tick(game, dt) {
  if (game.screen !== SCREEN_PLAY || game.over) return;
  if (game.pendingAdvance) return; // let the player read the solved message
  game.secondsLeft = Math.max(0, game.secondsLeft - dt);
  if (game.secondsLeft <= 0) {
    game.failed += 1;
    game.streak = 0;
    setMessage(game, `Time! The ladder ${game.ladder.start.toUpperCase()} to ${game.ladder.target.toUpperCase()} got away.`, FEEDBACK_BAD);
    game.pendingAdvance = true;
  }
}

function setMessage(game, text, kind) {
  game.message = text;
  game.messageKind = kind;
}

/** Seconds left, whole. */
export function secondsLeft(game) {
  return Math.ceil(game.secondsLeft);
}
