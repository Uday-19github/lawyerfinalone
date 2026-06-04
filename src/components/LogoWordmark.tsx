import { firm } from '@/data/firm';
import { cn } from '@/lib/utils';

interface LogoWordmarkProps {
  size?: 'sm' | 'lg';
  variant?: 'light' | 'dark';
  /** Navbar mobile: tighter type so name + tagline fit beside the icon. */
  compactOnMobile?: boolean;
  className?: string;
}

export const LogoWordmark = ({
  size = 'sm',
  variant = 'light',
  compactOnMobile = false,
  className = '',
}: LogoWordmarkProps) => {
  const isLarge = size === 'lg';
  const TitleTag = isLarge ? 'h1' : 'span';
  const variantClass = variant === 'light' ? 'logo-wordmark-title--light' : 'logo-wordmark-title--dark';

  return (
    <div className={cn('inline-flex max-w-full flex-col items-stretch leading-none', className)}>
      <TitleTag
        className={cn(
          'logo-wordmark-title text-center',
          variantClass,
          isLarge
            ? 'text-[clamp(1.35rem,6.5vw,4.1rem)] whitespace-normal sm:whitespace-nowrap'
            : compactOnMobile
              ? 'text-[0.72rem] sm:text-[1.08rem] whitespace-nowrap'
              : 'text-[0.8rem] sm:text-[1.08rem] whitespace-nowrap',
          variant === 'light' ? 'text-cream' : 'text-ink',
        )}
      >
        ART LEGAL <span className="text-gold">&</span>{' '}
        <span className="normal-case">Co.</span>
      </TitleTag>
      <div
        className={cn(
          'logo-wordmark-divider',
          isLarge ? 'my-2 sm:my-3' : compactOnMobile ? 'my-1 sm:my-1.5' : 'my-1.5',
        )}
        aria-hidden="true"
      >
        <span className="text-gold text-[0.45rem] leading-none sm:text-[0.5rem]">◆</span>
      </div>
      <span
        className={cn(
          'logo-wordmark-tagline text-center',
          isLarge
            ? 'mt-0.5 text-[8px] tracking-[0.2em] sm:text-[10px] sm:tracking-[0.26em]'
            : compactOnMobile
              ? 'mt-0.5 text-[6px] leading-tight tracking-[0.12em] sm:text-[7.5px] sm:tracking-[0.26em]'
              : 'mt-0.5 text-[6px] tracking-[0.2em] sm:text-[7.5px] sm:tracking-[0.26em]',
          variant === 'light' ? 'text-gold-light' : 'text-gold-deep',
        )}
      >
        {firm.tagline}
      </span>
    </div>
  );
};
