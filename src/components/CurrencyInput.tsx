import { useRef } from 'react';
import { formatThousandsID } from '../utils';

interface CurrencyInputProps {
  value: string;
  onChange: (rawDigits: string) => void;
  placeholder?: string;
  required?: boolean;
}

/**
 * Formatted Indonesian Rupiah numeric input displaying dot thousand separators
 * (e.g., "34.800") while emitting raw digit strings ("34800") to parent state.
 */
export function CurrencyInput({
  value,
  onChange,
  placeholder = '0',
  required = false,
}: CurrencyInputProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const formatted = formatThousandsID(value);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const inputEl = e.target;
    const rawText = inputEl.value;
    const selStart = inputEl.selectionStart ?? rawText.length;
    const digitsBeforeCursor = rawText
      .slice(0, selStart)
      .replace(/\D/g, '').length;

    const digits = rawText.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
    onChange(digits);

    const nextFormatted = formatThousandsID(digits);
    window.requestAnimationFrame(() => {
      if (!inputRef.current) return;
      let seen = 0;
      let pos = 0;
      while (pos < nextFormatted.length && seen < digitsBeforeCursor) {
        if (/\d/.test(nextFormatted[pos])) {
          seen++;
        }
        pos++;
      }
      inputRef.current.setSelectionRange(pos, pos);
    });
  }

  return (
    <div className="input-currency-wrap">
      <span className="input-currency-prefix">Rp</span>
      <input
        ref={inputRef}
        className="input-currency-field"
        type="text"
        inputMode="numeric"
        value={formatted}
        placeholder={placeholder}
        onChange={handleChange}
        required={required}
      />
    </div>
  );
}
