import { useState } from 'react';
import { isValidNumber } from '../utils/validate';

const SLOT_COUNT = 6;

interface BetCardProps {
  id: string;
  numbers: number[];
  drawNumbers: number[];
  onAddNumber: (betId: string, number: number) => void;
  onRemoveBet: (betId: string) => void;
}

export function BetCard({
  id,
  numbers,
  drawNumbers,
  onAddNumber,
  onRemoveBet,
}: BetCardProps) {
  const drawSet = new Set(drawNumbers);
  const [newNum, setNewNum] = useState<number | ''>('');

  const handleInputChange = (value: string) => {
    const raw = value.replace(/\D/g, '');
    setNewNum(raw === '' ? '' : parseInt(raw, 10));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  const handleAdd = () => {
    if (newNum === '' || !isValidNumber(newNum)) return;
    if (numbers.length >= SLOT_COUNT) return;
    if (numbers.includes(newNum)) return;
    onAddNumber(id, newNum);
    setNewNum('');
  };

  const isComplete = numbers.length === SLOT_COUNT;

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

      <div className="grid grid-cols-6 gap-2">
        {Array.from({ length: SLOT_COUNT }).map((_, slotIndex) => {
          const number = numbers[slotIndex];
          const hasNumber = number != null;
          const hit = hasNumber && drawSet.has(number);

          if (hasNumber) {
            return (
              <div
                key={slotIndex}
                className={`aspect-square rounded-lg flex items-center justify-center font-bold text-xs transition-all duration-200 border ${
                  hit
                    ? 'bg-green-500 text-white border-green-600 shadow-[0_0_0_3px_rgba(34,197,94,0.35)]'
                    : 'bg-gray-100 text-gray-600 border-gray-200'
                }`}
                title={`Número ${String(number).padStart(2, '0')}${hit ? ' — ACERTOU!' : ''}`}
              >
                {String(number).padStart(2, '0')}
              </div>
            );
          }

          return (
            <div
              key={slotIndex}
              className="aspect-square rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 text-gray-400 text-xs bg-transparent hover:border-accent hover:bg-accent/10 transition-colors"
            >
              <span className="opacity-50">+</span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-2 pt-1">
        <input
          type="number"
          min="1"
          max="60"
          inputMode="numeric"
          value={newNum === '' ? '' : String(newNum).padStart(2, '0')}
          placeholder="00"
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isComplete}
          className="w-10 h-9 rounded-lg border text-center text-sm font-mono transition-all duration-200 ${
            isComplete
              ? 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'border-gray-300 focus:border-accent focus:ring-1 focus:ring-accent outline-none bg-white text-gray-900'
          }"
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={newNum === '' || !isValidNumber(newNum) || isComplete}
          className="flex-1 bg-accent text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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
          {numbers.length}/{SLOT_COUNT}
        </span>
        <span className={isComplete ? 'text-green-600 font-bold' : 'text-gray-400'}>
          {isComplete ? 'Completa' : 'Incompleta'}
        </span>
      </div>
    </article>
  );
}
