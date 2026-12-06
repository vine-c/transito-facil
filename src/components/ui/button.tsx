import { cva } from 'class-variance-authority'
import { clsx } from 'clsx'
import { Slot } from 'radix-ui'
import { twMerge } from 'tailwind-merge'
import type { ComponentProps } from 'react'
import type { VariantProps } from 'class-variance-authority'

const buttonVariants = cva('btn', {
  variants: {
    variant: {
      primary: 'btn-primary',
      secondary: 'btn-secondary',
      amber: 'btn-amber',
      onDark: 'btn-on-dark',
      quiet: 'btn-quiet',
      danger: 'btn-danger',
    },
  },
  defaultVariants: { variant: 'primary' },
})

type ButtonProps = ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }

export function Button({ asChild, variant, className, type = 'button', ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : 'button'
  return <Comp data-slot="button" className={twMerge(clsx(buttonVariants({ variant }), className))} type={asChild ? undefined : type} {...props} />
}
