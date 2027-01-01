import { useState, useCallback } from 'react';
import { isValidNumber } from '../utils/validate';

const MIN_NUMBERS = 6;
const MAX_NUMBERS = 15;

interface BetCardProps {
  id: string;
  numbers: number[];
  drawNumbers: number[];
  onAddNumber: (betId: string, number: number) => void;
  onRemoveNumber: (betId: string, number: number) => void;
  onRemoveBet: (betId: string) => void;
}

export function BetCard({
  id,
  numbers,
  drawNumbers,
  onAddNumber,
  onRemoveNumber,
  onRemoveBet,
}: BetCardProps) {
  const drawSet = new Set(drawNumbers);
  const [newNum, setNewNum] = useState<number | ''>('');

  const emptySlotCount = Math.max(0, MAX_NUMBERS - numbers.length);
  const [emptyValues, setEmptyValues] = useState<string[]>(() =>
    Array.from<string>({ length: emptySlotCount }).fill('')
  );

  // Sincroniza o tamanho quando a quantidade de slots vazios muda
  if (emptyValues.length !== emptySlotCount) {
    setEmptyValues(Array.from<string>({ length: emptySlotCount }).fill(''));
  }

  const extractNumbers = (text: string): number[] => {
    return text
      .split(/[\s\n,;]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .map((s) => parseInt(s, 10))
      .filter((n) => isValidNumber(n));
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text');
    const nums = extractNumbers(pasted);
    fillEmptySlots(nums);
  };

  const fillEmptySlots = (nums: number[]) => {
    const existingSet = new Set(numbers);
    const toAdd: number[] = [];

    for (const num of nums) {
      if (numbers.length + toAdd.length >= MAX_NUMBERS) break;
      if (existingSet.has(num) || toAdd.includes(num)) continue;
      toAdd.push(num);
    }

    if (toAdd.length > 0) {
      for (const n of toAdd) {
        onAddNumber(id, n);
      }
      setEmptyValues(
        Array.from<string>({
          length: Math.max(0, MAX_NUMBERS - numbers.length - toAdd.length),
        }).fill('')
      );
      setNewNum('');
    }
  };

  const handleEmptyChange = useCallback(
    (index: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/\D/g, '');
      const next = [...emptyValues];
      next[index] = raw === '' ? '' : raw;
      setEmptyValues(next);
      setNewNum(parseInt(raw, 10) || '');
    },
    [emptyValues]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
    if (
      !/^\d$/.test(e.key) &&
      e.key !== 'Backspace' &&
      e.key !== 'Tab' &&
      e.key !== 'ArrowLeft' &&
      e.key !== 'ArrowRight' &&
      e.key !== 'Delete'
    ) {
      e.preventDefault();
    }
  };

  const handleAdd = () => {
    if (newNum === '' || !isValidNumber(newNum)) return;
    if (numbers.length >= MAX_NUMBERS) return;
    if (numbers.includes(newNum)) return;
    onAddNumber(id, newNum);
    setNewNum('');
    setEmptyValues((prev) => prev.map((v) => (v === String(newNum) ? '' : v)));
  };

  const handleEditSlot = (
    original: number,
    e: React.FocusEvent<HTMLInputElement>
  ) => {
    const raw = e.target.value.replace(/\D/g, '');
    const num = raw === '' ? original : parseInt(raw, 10);
    if (!isValidNumber(num)) return;
    if (num === original) return;
    if (numbers.includes(num)) return;
    onRemoveNumber(id, original);
    onAddNumber(id, num);
  };

  const handleRemove = (n: number) => {
    onRemoveNumber(id, n);
  };

  const isComplete = numbers.length >= MIN_NUMBERS;
  const canRemove = numbers.length > MIN_NUMBERS;

  return (
    <article className="cartela-card p-4 flex flex-col gap-3">
      <header className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-medium text-gray-800">
          Cartela #{id.slice(-4)}
        </h3>
        <button
          type="button"
          onClick={() => onRemoveBet(id)}
          aria-label="Remover cartela"
          className="flex -m-1.5 items-center p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-sm transition-colors"
        >
          <span className="sr-only">Remover cartela</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </header>

      {/* Slots de input: números preenchidos + slots vazios */}
      <div className="grid grid-cols-5 gap-2">
        {/* Números já preenchidos (cada um é um input editável com botão remover) */}
        {numbers.map((n) => {
          const hit = drawSet.has(n);
          return (
            <div key={n} className="flex flex-col items-center gap-1">
              <input
                type="text"
                inputMode="numeric"
                defaultValue={String(n).padStart(2, '0')}
                maxLength={2}
                onBlur={(e) => handleEditSlot(n, e)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter')
                    (e.target as HTMLInputElement).blur();
                }}
                onPaste={handlePaste}
                className={`w-10 h-10 rounded-lg border text-center text-sm font-mono transition-all duration-200 ${
                  hit
                    ? 'bg-green-100 border-green-500 text-green-700 font-bold shadow-[0_0_0_3px_rgba(34,197,94,0.25)]'
                    : 'bg-white border-gray-500 text-gray-900 focus:border-accent focus:ring-1 focus:ring-accent outline-none'
                }`}
                title={`Número ${String(n).padStart(2, '0')}${hit ? ' — ACERTOU!' : ''}`}
              />
              <button
                type="button"
                onClick={() => handleRemove(n)}
                disabled={!canRemove}
                aria-label={`Remover ${String(n).padStart(2, '0')}`}
                className={`flex -m-1.5 p-1.5 rounded-sm transition-colors ${
                  !canRemove
                    ? 'text-gray-300 cursor-not-allowed opacity-50'
                    : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                }`}
                title="Remover número"
              >
                <span className="sr-only">Remover número</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          );
        })}
        {/* Slots vazios disponíveis para preencher */}
        {emptyValues.map((_val, i) => (
          <div key={`empty-${i}`} className="flex flex-col items-center gap-1">
            <input
              type="text"
              inputMode="numeric"
              maxLength={2}
              value={emptyValues[i]}
              placeholder="00"
              onChange={handleEmptyChange(i)}
              onKeyDown={handleKeyDown}
              onPaste={handlePaste}
              disabled={numbers.length >= MAX_NUMBERS}
              className={`w-10 h-10 rounded-lg border text-center text-sm font-mono transition-all duration-200 ${
                numbers.length >= MAX_NUMBERS
                  ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                  : emptyValues[i]
                  ? 'border-accent bg-accent/10 text-gray-900'
                  : 'border-gray-500 focus:border-accent focus:ring-1 focus:ring-accent outline-none bg-white text-gray-900'
              }`}
            />
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={handleAdd}
          disabled={
            newNum === '' ||
            !isValidNumber(newNum) ||
            numbers.length >= MAX_NUMBERS ||
            numbers.includes(newNum)
          }
          className="flex-1 bg-accent text-white px-3 py-2 rounded-lg text-xs font-medium accent-hover-bg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Adicionar
        </button>
      </div>

      <div className="flex items-center justify-between text-[10px] font-medium pt-1">
        <span
          className={`${
            isComplete ? 'text-green-600' : 'text-gray-500'
          }`}
        >
          {numbers.length}/{MAX_NUMBERS}
        </span>
        <span className={isComplete ? 'text-green-600 font-bold' : 'text-gray-400'}>
          {isComplete ? 'Completa' : 'Incompleta'}
        </span>
      </div>
    </article>
  );
}
