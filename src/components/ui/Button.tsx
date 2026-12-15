import { type ButtonHTMLAttributes, type AnchorHTMLAttributes, forwardRef } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost';

interface BaseProps {
  variant?: Variant;
  showArrow?: boolean;
  className?: string;
}

type ButtonElementProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

type RouterLinkProps = BaseProps &
  LinkProps & {
    as: 'link';
  };

type AnchorElementProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
  };

export type ButtonProps = ButtonElementProps | RouterLinkProps | AnchorElementProps;

const variantClasses: Record<Variant, string> = {
  primary:
    'btn-primary group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian',
  secondary:
    'btn-glass group border border-black/15 bg-white/75 text-[#0C0F14] hover:border-accent-500/60 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-silver-50 dark:hover:border-accent-400/60 dark:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400',
  ghost:
    'group relative inline-flex items-center gap-2 font-heading text-sm font-medium text-[#0C0F14] dark:text-silver-100 whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 rounded-sm',
};

function InnerContent({
  variant = 'primary',
  showArrow,
  children,
}: {
  variant?: Variant;
  showArrow?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:animate-shimmer group-hover:opacity-100"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
        {children}
        {showArrow && (
          <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 ease-expo-out group-hover:translate-x-1" />
        )}
      </span>
      {variant === 'ghost' && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-expo-out group-hover:scale-x-100"
        />
      )}
    </>
  );
}

export const Button = forwardRef<HTMLElement, ButtonProps>((props, ref) => {
  const { variant = 'primary', showArrow = false, className, children, ...rest } = props;
  const classes = cn(variantClasses[variant], className);

  if (props.as === 'link') {
    const { as: _as, ...linkProps } = rest as RouterLinkProps;
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} className={classes} {...linkProps}>
        <InnerContent variant={variant} showArrow={showArrow}>
          {children}
        </InnerContent>
      </Link>
    );
  }

  if (props.as === 'a') {
    const { as: _as, ...anchorProps } = rest as AnchorElementProps;
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} className={classes} {...anchorProps}>
        <InnerContent variant={variant} showArrow={showArrow}>
          {children}
        </InnerContent>
      </a>
    );
  }

  const { as: _as, type = 'button', ...buttonProps } = rest as ButtonElementProps;
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type={type} className={classes} {...buttonProps}>
      <InnerContent variant={variant} showArrow={showArrow}>
        {children}
      </InnerContent>
    </button>
  );
});

Button.displayName = 'Button';
