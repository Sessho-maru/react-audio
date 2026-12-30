import type { ComponentPropsWithoutRef } from 'react';
import { css, cx } from '@styled-system/css';

type Props = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
} & Omit<ComponentPropsWithoutRef<'button'>, 'type' | 'role' | 'onClick'>;

const Switch = ({ checked, onCheckedChange, className, ...props }: Props) => (
  <button
    {...props}
    type='button'
    role='switch'
    aria-checked={checked}
    className={cx(styles.track, className)}
    onClick={() => onCheckedChange(!checked)}
  >
    <span className={styles.thumb} />
  </button>
);

const styles = {
  track: css({
    position: 'relative',
    width: '52px',
    height: '24px',
    borderRadius: 'circle',
    backgroundColor: 'app.label/40',
    cursor: 'pointer',
    transition: 'background-color 150ms',
    _checked: {
      backgroundColor: 'app.primary',
    },
    _focusVisible: {
      outline: 'border.focus.button',
      outlineOffset: '2px',
    },
    '& > span': {
      transform: 'translateX(0)',
    },
    '&[aria-checked="true"] > span': {
      transform: 'translateX(28px)',
    },
  }),
  thumb: css({
    position: 'absolute',
    top: '3px',
    left: '3px',
    width: '18px',
    height: '18px',
    borderRadius: 'circle',
    backgroundColor: 'white',
    transition: 'transform 150ms',
  }),
};

export default Switch;
