'use client';

import { useState, useCallback } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RatingProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onChange?: (value: number) => void;
  showValue?: boolean;
  className?: string;
}

const sizeMap = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

export default function Rating({
  value,
  max = 5,
  size = 'md',
  interactive = false,
  onChange,
  showValue = false,
  className,
}: RatingProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  const handleClick = useCallback(
    (starIndex: number) => {
      if (interactive && onChange) {
        onChange(starIndex);
      }
    },
    [interactive, onChange]
  );

  const displayValue = hoverValue ?? value;

  return (
    <div
      className={cn('inline-flex items-center gap-0.5', className)}
      role={interactive ? 'radiogroup' : 'img'}
      aria-label={`Calificación: ${value} de ${max} estrellas`}
    >
      {Array.from({ length: max }, (_, i) => {
        const starIndex = i + 1;
        const fillPercentage = Math.min(1, Math.max(0, displayValue - i));

        return (
          <button
            key={i}
            type="button"
            className={cn(
              'relative transition-transform duration-150',
              interactive
                ? 'cursor-pointer hover:scale-110 focus:outline-none focus:ring-1 focus:ring-primary rounded-sm'
                : 'cursor-default'
            )}
            onClick={() => handleClick(starIndex)}
            onMouseEnter={() => interactive && setHoverValue(starIndex)}
            onMouseLeave={() => interactive && setHoverValue(null)}
            disabled={!interactive}
            tabIndex={interactive ? 0 : -1}
            role={interactive ? 'radio' : undefined}
            aria-checked={interactive ? starIndex === value : undefined}
            aria-label={interactive ? `${starIndex} estrella${starIndex > 1 ? 's' : ''}` : undefined}
          >
            {/* Empty star (background) */}
            <Star
              className={cn(
                sizeMap[size],
                'text-neutral-300 dark:text-neutral-600'
              )}
              fill="currentColor"
              strokeWidth={0}
            />

            {/* Filled star (overlay with clip) */}
            {fillPercentage > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercentage * 100}%` }}
              >
                <Star
                  className={cn(sizeMap[size], 'text-amber-400')}
                  fill="currentColor"
                  strokeWidth={0}
                />
              </span>
            )}
          </button>
        );
      })}

      {showValue && (
        <span className="ml-1.5 text-sm font-medium text-neutral-600 dark:text-neutral-400">
          {value.toFixed(1)}
        </span>
      )}
    </div>
  );
}
