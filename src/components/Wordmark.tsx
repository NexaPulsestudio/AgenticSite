interface WordmarkProps {
  size?: 'sm' | 'md' | 'lg';
}

export function Wordmark({ size = 'md' }: WordmarkProps) {
  const primarySize =
    size === 'sm'
      ? 'text-base'
      : size === 'lg'
        ? 'text-xl sm:text-2xl'
        : 'text-lg';
  const secondarySize =
    size === 'sm'
      ? 'text-sm'
      : size === 'lg'
        ? 'text-base sm:text-lg'
        : 'text-[15px]';

  return (
    <span className="inline-flex items-baseline gap-2 whitespace-nowrap shrink-0 select-none">
      <span
        className={`wordmark-agentic uppercase text-[#f4f4f5] leading-none ${primarySize}`}
      >
        AGENTIC
      </span>{' '}
      <span
        className={`font-display font-semibold tracking-[0.04em] text-[#b4b4bc] leading-none ${secondarySize}`}
      >
        Systems
      </span>
    </span>
  );
}
