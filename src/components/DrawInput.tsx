import { NumberInput } from './NumberInput';

interface DrawInputProps {
  draw: number[];
  onSetNumber: (index: number, value: number) => void;
  onClear: () => void;
  isValid: boolean;
}

export function DrawInput({
  draw,
  onSetNumber,
  onClear,
  isValid,
}: DrawInputProps) {
  const handlePaste = (index: number) => (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text');
    const nums = pasted
      .split(/[\s\n,;]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .map((s) => parseInt(s, 10))
      .filter((n) => Number.isInteger(n) && n >= 1 && n <= 60);

    nums.forEach((num, i) => {
      const targetIndex = index + i;
      if (targetIndex < 6) {
        onSetNumber(targetIndex, num);
      }
    });
  };

  return (
    <section className="max-w-xl mx-auto mb-8">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Números sorteados (Mega Sena da Virada)
      </h2>

      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <NumberInput
            key={i}
            value={draw[i] == null || draw[i] === 0 ? '' : draw[i]}
            onChange={(e) => {
              const val = e.target.value.replace(/\D/g, '');
              const num = val === '' ? 0 : parseInt(val, 10);
              onSetNumber(i, num);
            }}
            placeholder="00"
            onPaste={handlePaste(i)}
          />
        ))}
      </div>

      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={onClear}
          disabled={draw.every((n) => n == null || n === 0)}
          className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Limpar sorteio
        </button>
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${
          isValid ? 'text-green-700 bg-green-100' : 'text-gray-500 bg-gray-100'
        }`}>
          {isValid ? 'Sorteio válido' : 'Preencha os 6 números sorteados'}
        </span>
      </div>
    </section>
  );
}
