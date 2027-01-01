export const MIN_NUM = 1;
export const MAX_NUM = 60;
export const MIN_BET_NUMBERS = 6;
export const MAX_NUMBERS = 15;
export const DRAW_SIZE = 6;

export function isValidNumber(n: number): boolean {
  return Number.isInteger(n) && n >= MIN_NUM && n <= MAX_NUM;
}

export function hasDuplicates<T>(arr: T[]): boolean {
  return new Set(arr).size !== arr.length;
}

export function isValidBet(numbers: number[]): boolean {
  if (numbers.length < MIN_BET_NUMBERS) return false;
  if (hasDuplicates(numbers)) return false;
  return numbers.every(isValidNumber);
}

export function isValidDraw(numbers: number[]): boolean {
  if (numbers.length !== DRAW_SIZE) return false;
  if (hasDuplicates(numbers)) return false;
  return numbers.every(isValidNumber);
}

export function countMatches(betNumbers: number[], drawNumbers: number[]): number {
  const drawSet = new Set(drawNumbers);
  return betNumbers.filter((n) => drawSet.has(n)).length;
}

export function prizeTier(matches: number): 'sena' | 'quina' | 'quadra' | 'none' {
  if (matches === 6) return 'sena';
  if (matches === 5) return 'quina';
  if (matches === 4) return 'quadra';
  return 'none';
}

export function formatNumber(n: number): string {
  return String(n).padStart(2, '0');
}
