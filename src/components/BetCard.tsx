import { useState, useCallback } from 'react';
import { isValidNumber, MIN_BET_NUMBERS, MAX_NUMBERS } from '../utils/validate';

interface BetCardProps {
  id: string;
  numbers: number[];
  drawNumbers: number[];
  onAddNumber: (betId: string, number: number) => void;
  onRemoveNumber: (betId: string, number: number) => void;
  onRemoveBet: (betId: string) => void;
  errors?: { tooFew?: boolean; duplicates?: boolean; invalid?: boolean };
}

export function BetCard({
  id,
  numbers,
  drawNumbers,
  onAddNumber,
  onRemoveNumber,
  onRemoveBet,
  errors,
}: BetCardProps) {
  const drawSet = new Set(drawNumbers);
  const [showExtraInput, setShowExtraInput] = useState(false);
  const [extraNum, setExtraNum] = useState<number | ''>('');

  const canRemove = numbers.length > MIN_BET_NUMBERS;
  const canAddMore = numbers.length < MAX_NUMBERS;
  const hitCount = numbers.filter((n) => drawSet.has(n)).length;

  const handleNumberBlur = (
    original: number,
    e: React.FocusEvent<HTMLInputElement>
  ) => {
    const raw = e.target.value.replace(/\D/g, '');
    if (raw === '') return;
    const num = parseInt(raw, 10);
    if (!isValidNumber(num)) {
      // Redefine para o valor original se fora do range 1-60
      e.target.value = String(original);
      return;
    }
    if (num === original) return;
    if (numbers.includes(num)) return;
    onRemoveNumber(id, original);
    onAddNumber(id, num);
  };

  const handleRemove = (n: number) => {
    if (!canRemove) return;
    onRemoveNumber(id, n);
  };

  const handleAddExtra = () => {
    if (extraNum === '' || !isValidNumber(extraNum)) return;
    if (!canAddMore) return;
    if (numbers.includes(extraNum)) return;
    onAddNumber(id, extraNum);
    setExtraNum('');
    setShowExtraInput(false);
  };

  const handleExtraKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddExtra();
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

  const extraSlotCount = Math.max(0, MAX_NUMBERS - numbers.length - (showExtraInput ? 1 : 0));
  const [extraValues, setExtraValues] = useState<string[]>(() =>
    Array.from<string>({ length: extraSlotCount }).fill('')
  );

  if (extraValues.length !== extraSlotCount) {
    setExtraValues(Array.from<string>({ length: extraSlotCount }).fill(''));
  }

  const handleExtraChange = useCallback(
    (index: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/\D/g, '');
      const next = [...extraValues];
      next[index] = raw === '' ? '' : raw;
      setExtraValues(next);
    },
    [extraValues]
  );

  const handleExtraBlur = useCallback(
    (index: number) => (e: React.FocusEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/\D/g, '');
      if (raw === '') return;
      const num = parseInt(raw, 10);
      if (!isValidNumber(num)) return;
      if (numbers.includes(num)) return;
      if (extraValues.includes(String(num))) return;
      onAddNumber(id, num);
      setExtraValues((prev) => prev.map((v, i) => (i === index ? '' : v)));
    },
    [numbers, extraValues]
  );

  const inputClass = (hit: boolean, isEmpty: boolean) => `
    w-10 h-11 rounded-lg border text-center text-sm font-mono transition-all duration-200
    ${hit
      ? 'bg-green-100 border-green-500 text-green-700 font-bold shadow-[0_0_0_3px_rgba(34,197,94,0.25)]'
      : isEmpty
      ? 'border-red-500 bg-red-50 text-red-600 focus:border-accent focus:ring-1 focus:ring-accent outline-none'
      : 'border-gray-500 text-gray-900 focus:border-accent focus:ring-1 focus:ring-accent outline-none bg-white'}
  `;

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

      {/* Erros de validação */}
      {errors && (
        <div className="flex gap-1 text-[10px]">
          {errors.tooFew && (
            <span className="text-red-600 bg-red-50 px-2 py-0.5 rounded">
              Mínimo 6 números
            </span>
          )}
          {errors.duplicates && (
            <span className="text-red-600 bg-red-50 px-2 py-0.5 rounded">
              Números duplicados
            </span>
          )}
          {errors.invalid && (
            <span className="text-red-600 bg-red-50 px-2 py-0.5 rounded">
              Número inválido
            </span>
          )}
        </div>
      )}

      {/* 6 inputs obrigatórios estilo 2FA — linha horizontal */}
      <div className="flex items-center gap-1 flex-wrap mb-2">
        {Array.from({ length: MIN_BET_NUMBERS }).map((_, i) => {
          const n = numbers[i];
          const hasNumber = n != null;
          const hit = hasNumber && drawSet.has(n);
          const isEmpty = !hasNumber;

          return (
            <div key={`${i}-${hasNumber ? n : 'empty'}`} className="flex flex-col items-center gap-1">
              <input
                type="text"
                inputMode="numeric"
                defaultValue={hasNumber ? String(n) : ''}
                placeholder="00"
                onBlur={hasNumber ? (e) => handleNumberBlur(n, e) : undefined}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    const target = e.target as HTMLInputElement;
                    if (!hasNumber && target.value) {
                      const val = parseInt(target.value.replace(/\D/g, ''), 10);
                      if (isValidNumber(val) && !numbers.includes(val)) {
                        onAddNumber(id, val);
                      }
                    }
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
                }}
                onPaste={(e) => {
                  e.preventDefault();
                  const pasted = e.clipboardData.getData('text');
                  const nums = pasted
                    .split(/[\s\n,;]+/)
                    .map((s) => s.trim())
                    .filter((s) => s.length > 0)
                    .map((s) => parseInt(s, 10))
                    .filter((n2) => isValidNumber(n2));
                  nums.forEach((num, idx) => {
                    const targetIdx = i + idx;
                    if (targetIdx < MAX_NUMBERS && !numbers.includes(num)) {
                      onAddNumber(id, num);
                    }
                  });
                }}
                className={inputClass(hit, isEmpty)}
                title={hasNumber ? `Número ${String(n).padStart(2, '0')}${hit ? ' — ACERTOU!' : ''}` : 'Campo obrigatório'}
              />
              {hasNumber && canRemove && (
                <button
                  type="button"
                  onClick={() => handleRemove(n)}
                  aria-label={`Remover ${String(n).padStart(2, '0')}`}
                  className="flex -m-1.5 p-1.5 text-gray-400 hover:text-red-600 transition-colors"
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
              )}
            </div>
          );
        })}
      </div>

      {/* Números adicionais (7º a 15º) — linha horizontal */}
      {numbers.slice(MIN_BET_NUMBERS).length > 0 && (
        <div className="flex items-center gap-1 flex-wrap mb-2">
          {numbers.slice(MIN_BET_NUMBERS).map((n) => {
            const hit = drawSet.has(n);
            return (
              <div key={n} className="flex flex-col items-center gap-1">
                <input
                  type="text"
                  inputMode="numeric"
                  defaultValue={String(n)}
                  onBlur={(e) => handleNumberBlur(n, e)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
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
                  }}
                  onPaste={(e) => {
                    e.preventDefault();
                    const pasted = e.clipboardData.getData('text');
                    const nums = pasted
                      .split(/[\s\n,;]+/)
                      .map((s) => s.trim())
                      .filter((s) => s.length > 0)
                      .map((s) => parseInt(s, 10))
                      .filter((n2) => isValidNumber(n2));
                    nums.forEach((num) => {
                      if (!numbers.includes(num)) {
                        onAddNumber(id, num);
                      }
                    });
                  }}
                  className={inputClass(hit, false)}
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
        </div>
      )}

      {/* 7º campo: botão + que vira input — na mesma linha */}
      {canAddMore && (
        <div className="flex items-center gap-1 flex-wrap mb-2">
          {showExtraInput ? (
            <>
              <input
                type="text"
                inputMode="numeric"
                value={extraNum === '' ? '' : String(extraNum)}
                placeholder="+"
                onChange={(e) => {
                  const raw = e.target.value.replace(/\D/g, '');
                  setExtraNum(raw === '' ? '' : parseInt(raw, 10));
                }}
                onKeyDown={handleExtraKeyDown}
                onBlur={handleAddExtra}
                className="w-10 h-11 rounded-lg border text-center text-sm font-mono border-accent bg-accent/10 text-gray-900 focus:border-accent focus:ring-1 focus:ring-accent outline-none"
              />
              {/* Slots adicionais para colar múltiplos números */}
              {extraValues.map((val, i) => (
                <input
                  key={`extra-${i}`}
                  type="text"
                  inputMode="numeric"
                  value={val}
                  placeholder="00"
                  onChange={handleExtraChange(i)}
                  onBlur={handleExtraBlur(i)}
                  onKeyDown={handleExtraKeyDown}
                  onPaste={(e) => {
                    e.preventDefault();
                    const pasted = e.clipboardData.getData('text');
                    const nums = pasted
                      .split(/[\s\n,;]+/)
                      .map((s) => s.trim())
                      .filter((s) => s.length > 0)
                      .map((s) => parseInt(s, 10))
                      .filter((n2) => isValidNumber(n2));
                    nums.forEach((num) => {
                      if (!numbers.includes(num) && !extraValues.includes(String(num))) {
                        onAddNumber(id, num);
                      }
                    });
                    setExtraValues(Array.from<string>({ length: extraSlotCount }).fill(''));
                  }}
                  className="w-10 h-11 rounded-lg border text-center text-sm font-mono border-gray-500 text-gray-900 focus:border-accent focus:ring-1 focus:ring-accent outline-none bg-white"
                />
              ))}
            </>
          ) : (
            <button
              type="button"
              onClick={() => setShowExtraInput(true)}
              className="w-10 h-11 rounded-lg border-2 border-dashed border-accent bg-accent/5 text-accent font-bold text-sm flex items-center justify-center hover:bg-accent/10 transition-colors"
              aria-label="Adicionar número"
            >
              +
            </button>
          )}
        </div>
      )}

      <div className="flex items-center justify-between text-[10px] font-medium pt-1">
        <span
          className={`${
            numbers.length >= MIN_BET_NUMBERS ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {numbers.length}/{MAX_NUMBERS}
        </span>
        <span className={hitCount > 0 ? 'text-green-600 font-bold' : 'text-gray-400'}>
          {hitCount} acerto{hitCount !== 1 ? 's' : ''}
        </span>
      </div>
    </article>
  );
}
