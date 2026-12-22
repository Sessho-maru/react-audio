import type { ComponentPropsWithoutRef } from 'react';
import { css, cva, cx } from '@styled-system/css';
import type { FontSizeToken, SystemStyleObject } from '@styled-system/types';

type Props = {
  css?: SystemStyleObject;
  size?: FontSizeToken;
  ellipsis?: boolean;
  bold?: boolean;
} & (
  | ({ type?: 'paragraph' } & ComponentPropsWithoutRef<'p'>)
  | ({ type: 'link' } & Omit<ComponentPropsWithoutRef<'a'>, 'type'>)
  | ({ type: 'label' } & ComponentPropsWithoutRef<'span'>)
);

const Text = (props: Props) => {
  switch (props.type) {
    case 'link': {
      const { type, size, css: cssProp, ellipsis, bold, className, ...nativeProps } = props;

      return (
        <a
          {...nativeProps}
          className={cx(css(styles.root({ type, size, ellipsis, bold }), cssProp), className)}
        />
      );
    }
    case 'label': {
      const { type, size, css: cssProp, ellipsis, bold, className, ...nativeProps } = props;

      return (
        <span
          {...nativeProps}
          className={cx(css(styles.root({ type, size, ellipsis, bold }), cssProp), className)}
        />
      );
    }
    default: {
      const {
        type = 'paragraph',
        size,
        ellipsis,
        bold,
        css: cssProp,
        className,
        ...nativeProps
      } = props;

      return (
        <p
          {...nativeProps}
          className={cx(css(styles.root({ type, size, ellipsis, bold }), cssProp), className)}
        />
      );
    }
  }
};

const styles = {
  root: cva({
    base: {
      fontSize: 'inherit',
      lineHeight: 'inherit',
      fontFamily: 'default',
    },
    variants: {
      type: {
        paragraph: {
          color: 'inherit',
        },
        link: {
          color: 'blue',
          cursor: 'pointer',
        },
        label: {
          color: 'app.label',
          fontStyle: 'italic',
          fontFamily: 'label',
        },
      },
      size: {
        '2xs': { fontSize: '2xs' },
        xs: { fontSize: 'xs' },
        sm: { fontSize: 'sm' },
        md: { fontSize: 'md' },
        lg: { fontSize: 'lg' },
        xl: { fontSize: 'xl' },
        '2xl': { fontSize: '2xl' },
        '3xl': { fontSize: '3xl' },
        '4xl': { fontSize: '4xl' },
        '5xl': { fontSize: '5xl' },
        '6xl': { fontSize: '6xl' },
        '7xl': { fontSize: '7xl' },
        '8xl': { fontSize: '8xl' },
        '9xl': { fontSize: '9xl' },
      },
      ellipsis: {
        true: {
          display: 'block',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        },
      },
      bold: {
        true: {
          fontWeight: 'bold',
        },
      },
    },
  }).raw,
};

export default Text;
