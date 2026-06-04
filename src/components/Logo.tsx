import { cn } from '@/lib/utils';
import { LogoWordmark } from './LogoWordmark';

interface LogoProps {
  className?: string;
  showText?: boolean;
  /** Show wordmark on mobile (default: hidden below sm, icon only in navbar). */
  showTextOnMobile?: boolean;
  /** Shorter wordmark on mobile (firm name only). */
  compactOnMobile?: boolean;
  variant?: 'light' | 'dark';
  iconClassName?: string;
}

export const Logo = ({
  className = '',
  showText = true,
  showTextOnMobile = false,
  compactOnMobile = false,
  variant = 'light',
  iconClassName = 'h-8 w-auto sm:h-10',
}: LogoProps) => (
  <div
    className={cn(
      'flex min-w-0 max-w-full items-center gap-2 sm:gap-3',
      className,
    )}
  >
    <img
      src={new URL('../components/new.png', import.meta.url).toString()}
      alt="ART LEGAL & Co"
      className={cn('shrink-0 object-contain', iconClassName)}
    />
    {showText && (
      <div
        className={cn(
          'min-w-0 shrink',
          showTextOnMobile ? 'block' : 'hidden sm:block',
        )}
      >
        <LogoWordmark size="sm" variant={variant} compactOnMobile={compactOnMobile} />
      </div>
    )}
  </div>
);
