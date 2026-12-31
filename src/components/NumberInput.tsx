import type { ChangeEventHandler } from 'react';

interface NumberInputProps {
  value: number | '';
  onChange: ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
  error?: boolean;
  placeholder?: string;
}

export function NumberInput({
  value,
  onChange,
  disabled = false,
  error = false,
  placeholder = '',
}: NumberInputProps) {
  const displayValue = value === '' ? '' : String(value).padStart(2, '0');

  return (
    <input
      type="number"
      min={1}
      max={60}
      value={displayValue}
      onChange={(e) => {
        const raw = e.target.value.replace(/\D/g, '');
        const num = raw === '' ? '' : parseInt(raw, 10);
        if (typeof num === 'number' && !Number.isNaN(num)) {
          e.target.value = String(Math.min(60, Math.max(1, num)));
        }
        onChange(e);
      }}
      disabled={disabled}
      placeholder={placeholder}
      inputMode="numeric"
      className={`
        w-12 h-12 rounded-xl border text-center text-xl font-mono
        transition-all duration-200
        ${error ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none'}
        ${disabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white text-gray-900'}
      `}
    />
  );
}
