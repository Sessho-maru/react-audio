import type { CSSProperties, ElementType, FC, ReactNode } from 'react';
import { css, cva, cx } from '@styled-system/css';
import type { SpacingToken, SystemStyleObject } from '@styled-system/types';
import { token } from '@styled-system/tokens';

type GapToken =
  Extract<SpacingToken, `gap.${string}`> extends `gap.${infer Name}`
    ? Name
    : never;

type Gap = number | GapToken;

type Props<T extends ElementType | FC> = Omit<React.ComponentPropsWithoutRef<T>, 'as'> & {
  children: ReactNode;
  gap?: Gap;
  wrap?: boolean;
  align?: 'baseline' | 'normal' | 'stretch' | 'flex-start' | 'flex-end' | 'center';
  justify?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around';
  as?: T;
  css?: SystemStyleObject;
};

const getGap = (gap?: Gap) => {
  if (typeof gap === 'undefined') return undefined;

  if (typeof gap === 'number') {
    return `${gap}px`;
  }

  return token.var(`spacing.gap.${gap}`);
};

const Stack = <T extends ElementType = 'div'>({
  as: tag,
  children,
  gap = 0,
  wrap,
  align = 'normal',
  justify = 'flex-start',
  className,
  css: cssProp,
  style,
  ...props
}: Props<T>) => {
  const Tag = tag || 'div';

  return (
    <Tag
      {...props}
      data-wrap={wrap}
      className={cx(css(styles.root({ wrap, align, justify }), cssProp), className)}
      style={{ '--stack-gap': getGap(gap), ...style } as CSSProperties}
    >
      {children}
    </Tag>
  );
};

const styles = {
  root: cva({
    base: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--stack-gap)',
    },
    variants: {
      align: {
        baseline: {
          alignItems: 'baseline',
        },
        normal: {
          alignItems: 'normal',
        },
        stretch: {
          alignItems: 'stretch',
        },
        'flex-start': {
          alignItems: 'flex-start',
        },
        'flex-end': {
          alignItems: 'flex-end',
        },
        center: {
          alignItems: 'center',
        },
      },
      justify: {
        'flex-start': {
          justifyContent: 'flex-start',
        },
        'flex-end': {
          justifyContent: 'flex-end',
        },
        center: {
          justifyContent: 'center',
        },
        'space-between': {
          justifyContent: 'space-between',
        },
        'space-around': {
          justifyContent: 'space-around',
        },
      },
      wrap: {
        true: {
          flexWrap: 'wrap',
        },
      },
    },
  }).raw,
};

export default Stack;
