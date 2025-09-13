import React, { useEffect, useRef } from 'react';

interface OtpCodeInputsProps {
  length?: number;
  value: string[];
  onChange: (digits: string[]) => void;
  disabled?: boolean;
  autoSubmit?: boolean;
  onComplete?: (code: string) => void;
  className?: string;
}

const OtpCodeInputs: React.FC<OtpCodeInputsProps> = ({
  length = 6,
  value,
  onChange,
  disabled,
  autoSubmit = true,
  onComplete,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Auto submit when all digits are filled
  useEffect(() => {
    if (autoSubmit && value.every((d) => d.length === 1) && value.length === length) {
      onComplete?.(value.join(''));
    }
  }, [value, length, autoSubmit, onComplete]);

  const setDigit = (idx: number, digit: string) => {
    const next = [...value];
    next[idx] = digit;
    onChange(next);
  };

  return (
    <div
      ref={containerRef}
      className={'flex justify-center gap-1.5 ' + className}
      aria-label="One time password input"
    >
      {Array.from({ length }).map((_, idx) => (
        <input
          key={idx}
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]*"
          maxLength={1}
          className="w-8 h-8 lg:w-14 lg:h-12 rounded-lg bg-[#1c1a25] border border-white/10 text-center text-lg font-medium text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition disabled:opacity-40"
          value={value[idx] || ''}
          disabled={disabled}
          onChange={(e) => {
            const val = e.target.value.replace(/[^0-9]/g, '');
            if (!val) {
              setDigit(idx, '');
              return;
            }
            setDigit(idx, val[val.length - 1]);
            if (val && idx < length - 1) {
              const inputs = containerRef.current?.querySelectorAll('input');
              const nextEl = inputs?.[idx + 1] as HTMLInputElement | undefined;
              nextEl?.focus();
              nextEl?.select();
            }
          }}
          onKeyDown={(e) => {
            const inputs = containerRef.current?.querySelectorAll('input');
            if (e.key === 'Backspace' && !value[idx] && idx > 0) {
              const prevEl = inputs?.[idx - 1] as HTMLInputElement | undefined;
              prevEl?.focus();
              setDigit(idx - 1, '');
              e.preventDefault();
            }
            if (e.key === 'ArrowLeft' && idx > 0) {
              (inputs?.[idx - 1] as HTMLInputElement | undefined)?.focus();
            }
            if (e.key === 'ArrowRight' && idx < length - 1) {
              (inputs?.[idx + 1] as HTMLInputElement | undefined)?.focus();
            }
          }}
          onPaste={(e) => {
            const text = e.clipboardData
              .getData('text')
              .replace(/[^0-9]/g, '')
              .slice(0, length);
            if (text.length) {
              const next = [...value];
              for (let i = 0; i < text.length; i++) next[i] = text[i];
              onChange(next);
              const inputsAll = containerRef.current?.querySelectorAll('input');
              const lastIndex = Math.min(text.length - 1, length - 1);
              const lastEl = inputsAll?.[lastIndex] as HTMLInputElement | undefined;
              lastEl?.focus();
              lastEl?.select();
            }
            e.preventDefault();
          }}
        />
      ))}
    </div>
  );
};

export default OtpCodeInputs;
