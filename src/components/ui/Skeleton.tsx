import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular' | 'card';
  width?: string | number;
  height?: string | number;
  lines?: number;
}

function SkeletonBase({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'animate-pulse bg-neutral-200 dark:bg-neutral-700 rounded-lg',
        className
      )}
      aria-hidden="true"
    />
  );
}

export default function Skeleton({
  className,
  variant = 'text',
  width,
  height,
  lines = 1,
}: SkeletonProps) {
  const style: React.CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
  };

  if (variant === 'circular') {
    return (
      <SkeletonBase
        className={cn('rounded-full', className)}
      />
    );
  }

  if (variant === 'rectangular') {
    return (
      <SkeletonBase
        className={cn('rounded-xl', className)}
      />
    );
  }

  if (variant === 'card') {
    return (
      <div className={cn('space-y-4 p-4 rounded-2xl border border-neutral-200 dark:border-neutral-700', className)} aria-hidden="true">
        {/* Image placeholder */}
        <SkeletonBase className="w-full h-48 rounded-xl" />
        {/* Title */}
        <SkeletonBase className="h-5 w-3/4" />
        {/* Description */}
        <div className="space-y-2">
          <SkeletonBase className="h-4 w-full" />
          <SkeletonBase className="h-4 w-5/6" />
        </div>
        {/* Price */}
        <SkeletonBase className="h-6 w-1/3" />
      </div>
    );
  }

  // Text variant
  if (lines > 1) {
    return (
      <div className={cn('space-y-2', className)} style={style} aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => (
          <SkeletonBase
            key={i}
            className={cn(
              'h-4',
              i === lines - 1 ? 'w-3/4' : 'w-full'
            )}
          />
        ))}
      </div>
    );
  }

  return (
    <div style={style}>
      <SkeletonBase className={cn('h-4', className)} />
    </div>
  );
}

// Pre-built skeleton for product cards
export function ProductCardSkeleton({ className }: { className?: string }) {
  return <Skeleton variant="card" className={className} />;
}
