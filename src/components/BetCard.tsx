import { useState } from 'react';
import { NumberInput } from './NumberInput';
import { isValidNumber } from '../utils/validate';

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

  const handleAdd = () => {
    if (newNum === '' || !isValidNumber(newNum)) return;
    onAddNumber(id, newNum);
    setNewNum('');
  };

  return (
    <div className="bet-card bg-white border border-gray-200 rounded-2xl p-5 shadow-sm mb-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-800">Cartela #{id.slice(-4)}</h3>
        <button
          type="button"
          onClick={() => onRemoveBet(id)}
          className="text-red-500 hover:text-red-700 font-medium text-sm"
        >
          Remover cartela
        </button>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {numbers.map((n) => {
          const hit = drawSet.has(n);
          return (
            <div
              key={n}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-200 ${
                hit
                  ? 'bg-green-500 text-white shadow-[0_0_0_4px_rgba(34,197,94,0.3)]'
                  : 'bg-gray-100 text-gray-600 border border-gray-200 hover:border-gray-300'
              }`}
              title={`Número ${String(n).padStart(2, '0')}${hit ? ' — ACERTOU!' : ''}`}
            >
              {String(n).padStart(2, '0')}
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <NumberInput
          value={newNum}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder="+"
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={numbers.length >= 15 || newNum === ''}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Adicionar número
        </button>
      </div>

      {numbers.length > 0 && (
        <div className="text-xs text-gray-500">
          {numbers.length} número{numbers.length !== 1 ? 's' : ''} na cartela (mínimo 6)
        </div>
      )}
    </div>
  );
}
