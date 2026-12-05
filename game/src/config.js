// Ladder Rush: tuning. Five ladders a game, word length and time per ladder
// grow as you climb; points come from rungs, leftover time and streaks.
export const LADDER_PLAN = [
  { len: 3, seconds: 75 },
  { len: 3, seconds: 75 },
  { len: 4, seconds: 90 },
  { len: 4, seconds: 90 },
  { len: 5, seconds: 120 },
];

export const RUNG_POINTS = 100; // one valid step
export const SWAP_POINTS = 50; // a swap step (two letters trade places)
export const TIME_BONUS_PER_SECOND = 10; // seconds left when a ladder is solved
export const HINT_COST = 25; // a hint shows a valid next word
export const SWAP_COST = 15; // a swap costs points, once per ladder
export const STREAK_MULTIPLIERS = [1, 1.25, 1.5, 2]; // streak 0, 1, 2, 3+

// Rank titles for the end screen, by final score.
export const RANKS = [
  [2600, 'WORD WIZARD'],
  [1900, 'LADDER MASTER'],
  [1300, 'WORD CLIMBER'],
  [700, 'RUNG RUNNER'],
  [0, 'ROOKIE RUNGER'],
];

export function rankFor(score) {
  for (const [min, name] of RANKS) {
    if (score >= min) return name;
  }
  return 'ROOKIE RUNGER';
}

export function streakMultiplier(streak) {
  const index = Math.min(streak, STREAK_MULTIPLIERS.length - 1);
  return STREAK_MULTIPLIERS[index];
}
