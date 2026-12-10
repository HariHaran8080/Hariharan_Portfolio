
import { cva, type VariantProps } from 'class-variance-authority';
import {
  FlipButton as FlipButtonPrimitive,
  FlipButtonFront as FlipButtonFrontPrimitive,
  FlipButtonBack as FlipButtonBackPrimitive,
  type FlipButtonProps as FlipButtonPrimitiveProps,
  type FlipButtonFrontProps as FlipButtonFrontPrimitiveProps,
  type FlipButtonBackProps as FlipButtonBackPrimitiveProps,
} from '@/components/animate-ui/primitives/buttons/flip';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[box-shadow,_color,_background-color,_border-color,_outline-color,_text-decoration-color,_fill,_stroke] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none cursor-pointer",
  {
    variants: {
      variant: {
        default:
          'bg-accent text-bg shadow-sm hover:opacity-90',
        accent: 'bg-accent text-bg shadow-sm hover:opacity-90',
        outline:
          'border border-border/80 bg-surface/70 text-text shadow-sm hover:bg-surface hover:border-accent/40 transition-colors duration-200',
        ghost:
          'hover:bg-surface hover:text-text text-muted transition-colors duration-200',
        secondary:
          'bg-neutral-800 text-neutral-100 hover:bg-neutral-700',
        destructive:
          'bg-red-500 text-white hover:bg-red-600',
      },
      size: {
        default: 'h-9 px-4 py-2 has-[>svg]:px-3',
        sm: 'h-8 rounded-md gap-1.5 px-3 text-xs has-[>svg]:px-2.5',
        lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
        icon: 'size-9',
        'icon-sm': 'size-8',
        'icon-xs': 'size-7 text-xs',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

type FlipButtonProps = FlipButtonPrimitiveProps &
  VariantProps<typeof buttonVariants>;

function FlipButton({
  className,
  variant,
  size,
  ...props
}: FlipButtonProps) {
  return (
    <FlipButtonPrimitive
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

type FlipButtonFrontProps = FlipButtonFrontPrimitiveProps &
  VariantProps<typeof buttonVariants>;

function FlipButtonFront({
  className,
  variant,
  size,
  ...props
}: FlipButtonFrontProps) {
  return (
    <FlipButtonFrontPrimitive
      className={cn(
        variant || size ? buttonVariants({ variant, size }) : '',
        className,
      )}
      {...props}
    />
  );
}

type FlipButtonBackProps = FlipButtonBackPrimitiveProps &
  VariantProps<typeof buttonVariants>;

function FlipButtonBack({
  className,
  variant,
  size,
  ...props
}: FlipButtonBackProps) {
  return (
    <FlipButtonBackPrimitive
      className={cn(
        variant || size ? buttonVariants({ variant, size }) : '',
        className,
      )}
      {...props}
    />
  );
}

export {
  FlipButton,
  FlipButtonFront,
  FlipButtonBack,
  buttonVariants,
  type FlipButtonProps,
  type FlipButtonFrontProps,
  type FlipButtonBackProps,
};
