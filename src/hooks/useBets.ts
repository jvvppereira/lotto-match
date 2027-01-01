import { useState, useCallback } from 'react';
import type { Bet } from '../types';
import {
  countMatches,
  prizeTier,
  formatNumber,
  isValidNumber,
  hasDuplicates,
  MIN_BET_NUMBERS,
} from '../utils/validate';

export interface BetResult {
  id: string;
  numbers: number[];
  matches: number;
  tier: 'sena' | 'quina' | 'quadra' | 'none';
  formattedNumbers: string[];
}

export function useBets() {
  const [bets, setBets] = useState<Bet[]>([]);
  const [draw, setDrawState] = useState<number[]>([]);

  const addBet = useCallback(() => {
    setBets((prev) => [
      ...prev,
      { id: crypto.randomUUID(), numbers: [] },
    ]);
  }, []);

  const removeBet = useCallback((id: string) => {
    setBets((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const addNumberToBet = useCallback((betId: string, number: number) => {
    setBets((prev) =>
      prev.map((bet) => {
        if (bet.id !== betId) return bet;
        if (bet.numbers.includes(number)) return bet;
        return {
          ...bet,
          numbers: [...bet.numbers, number].sort((a, b) => a - b),
        };
      })
    );
  }, []);

  const removeNumberFromBet = useCallback(
    (betId: string, number: number) => {
      setBets((prev) =>
        prev.map((bet) => {
          if (bet.id !== betId) return bet;
          return {
            ...bet,
            numbers: bet.numbers.filter((n) => n !== number),
          };
        })
      );
    },
    []
  );

  const setDrawNumber = useCallback((index: number, value: number) => {
    setDrawState((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  }, []);

  const clearDraw = useCallback(() => {
    setDrawState([]);
  }, []);

  const clearBets = useCallback(() => {
    setBets([]);
  }, []);

  const results: BetResult[] = bets.map((bet) => {
    const matches = countMatches(bet.numbers, draw);
    return {
      id: bet.id,
      numbers: bet.numbers,
      matches,
      tier: prizeTier(matches),
      formattedNumbers: bet.numbers.map(formatNumber),
    };
  });

  const hasValidDraw = draw.length === 6 && new Set(draw).size === 6;

  const getBetErrors = useCallback(
    (betId: string): { tooFew?: boolean; duplicates?: boolean; invalid?: boolean } => {
      const bet = bets.find((b) => b.id === betId);
      if (!bet) return {};
      const errors: { tooFew?: boolean; duplicates?: boolean; invalid?: boolean } = {};
      if (bet.numbers.length < MIN_BET_NUMBERS) errors.tooFew = true;
      if (hasDuplicates(bet.numbers)) errors.duplicates = true;
      if (!bet.numbers.every(isValidNumber)) errors.invalid = true;
      return errors;
    },
    [bets]
  );

  return {
    bets,
    draw,
    results,
    addBet,
    removeBet,
    addNumberToBet,
    removeNumberFromBet,
    setDrawNumber,
    clearDraw,
    clearBets,
    hasValidDraw,
    getBetErrors,
  };
}
