'use client';

import { cva, type VariantProps } from 'class-variance-authority';

import {
  LiquidButton as LiquidButtonPrimitive,
  type LiquidButtonProps as LiquidButtonPrimitiveProps,
} from '@/components/animate-ui/primitives/buttons/liquid';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none text-sm font-medium transition-[box-shadow,_color,_background-color,_border-color,_outline-color,_text-decoration-color,_fill,_stroke] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none cursor-pointer",
  {
    variants: {
      variant: {
        default:
          '[--liquid-button-background-color:rgba(59,130,246,0.15)] [--liquid-button-color:#3b82f6] text-white border-2 border-[#3b82f6] shadow-none rounded-none',
        blue:
          '[--liquid-button-background-color:#1e3a8a] [--liquid-button-color:#3b82f6] text-white border-2 border-[#3b82f6] shadow-none rounded-none',
        destructive:
          '[--liquid-button-background-color:var(--accent)] [--liquid-button-color:var(--destructive)] text-white shadow-xs rounded-none',
        secondary:
          '[--liquid-button-background-color:var(--accent)] [--liquid-button-color:var(--secondary)] text-secondary hover:text-secondary-foreground shadow-xs rounded-none',
        ghost:
          '[--liquid-button-background-color:transparent] [--liquid-button-color:#3b82f6] text-white shadow-xs rounded-none',
      },
      size: {
        default: 'h-9 px-4 py-2 has-[>svg]:px-3 rounded-none',
        sm: 'h-8 rounded-none gap-1.5 px-3 has-[>svg]:px-2.5',
        lg: 'h-10 rounded-none px-6 has-[>svg]:px-4',
        icon: 'size-9 rounded-none',
        'icon-sm': 'size-8 rounded-none',
        'icon-lg': 'size-10 rounded-none',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

type LiquidButtonProps = LiquidButtonPrimitiveProps &
  VariantProps<typeof buttonVariants>;

function LiquidButton({
  className,
  variant,
  size,
  ...props
}: LiquidButtonProps) {
  return (
    <LiquidButtonPrimitive
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { LiquidButton, buttonVariants, type LiquidButtonProps };
