import Waves from 'node-waves';
import { token } from '@styled-system/tokens';
import { css, cva, cx } from '@styled-system/css';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import type { SystemStyleObject } from '@styled-system/types';

Waves.init();

type Size = 'lg' | 'md' | 'sm' | 'xs';
type Priority = 'first' | 'second' | 'third' | 'ghost' | 'destructive';
type Type = 'circle' | 'rect' | 'amulet';

export type ButtonProps = Omit<ComponentPropsWithRef<'button'>, 'type'> & {
  size?: Size;
  priority?: Priority;
  type?: Type;
  icon?: (props: { className: string; viewBox: string; fill: string }) => ReactNode;
  css?: SystemStyleObject;
};

const Button = ({
  size = 'md',
  priority = 'first',
  type = 'rect',
  icon,
  children,
  css: cssProp = {},
  className,
  ...props
}: ButtonProps) => (
  <button
    {...props}
    type={'button'}
    className={cx(css(styles.root({ size, priority, type }), cssProp), className)}
    tabIndex={priority === 'ghost' ? -1 : props.tabIndex}
  >
    {icon?.({
      className: css(styles.icon({ size })),
      viewBox: '0 0 24 24',
      fill: token.var('colors.app.icon'),
    })}
    {children}
  </button>
);

const styles = {
  root: cva({
    base: {
      display: 'flex',
      position: 'relative',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.3), 0 2px 4px -1px rgba(0,0,0,0.24)',
      _focusVisible: {
        outline: 'none',
        border: 'border.focus.button',
      },
      _disabled: {
        cursor: 'not-allowed',
        opacity: 0.5,
      },
    },
    variants: {
      size: {
        lg: {
          '--button-size': '5.3vw',
          minWidth: '80px',
          minHeight: '80px',
        },
        md: {
          '--button-size': '3.9vw',
          minWidth: '60px',
          minHeight: '60px',
        },
        sm: {
          '--button-size': '3.3vw',
          minWidth: '50px',
          minHeight: '50px',
        },
        xs: {
          '--button-size': '2.2vw',
          minWidth: '34px',
          minHeight: '34px',
        },
      },
      priority: {
        first: {
          backgroundColor: 'app.primary',
        },
        second: {
          backgroundColor: 'app.secondary',
        },
        third: {
          backgroundColor: 'app.tertiary',
        },
        ghost: {
          backgroundColor: 'transparent',
          boxShadow: 'none',
          border: 'none',
          _focus: {
            outline: 'none',
            border: 'none',
          },
          _focusVisible: {
            border: 'none',
          },
        },
        destructive: {
          backgroundColor: 'app.destructive',
        },
      },
      type: {
        circle: {
          width: 'var(--button-size)',
          height: 'var(--button-size)',
          borderRadius: 'circle',
        },
        rect: {
          paddingBlock: 'inset.xs',
          paddingInline: 'inset.sm',
          borderRadius: 'rect',
        },
        amulet: {
          paddingBlock: 'inset.xs',
          paddingInline: 'inset.sm',
          minWidth: '0',
          borderRadius: 'amulet',
        },
      },
    },
  }).raw,
  icon: cva({
    variants: {
      size: {
        lg: {
          width: '4vw',
          height: '4vw',
          minWidth: '60px',
          minHeight: '60px',
        },
        md: {
          width: '2.1vw',
          height: '2.1vw',
          minWidth: '32px',
          minHeight: '32px',
        },
        sm: {
          width: '1.6vw',
          height: '1.6vw',
          minWidth: '24px',
          minHeight: '24px',
        },
        xs: {
          width: '1.1vw',
          height: '1.1vw',
          minWidth: '18px',
          minHeight: '18px',
        },
      },
    },
  }).raw,
};

export default Button;
