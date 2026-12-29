import type { ComponentPropsWithoutRef } from 'react';
import { css } from '@styled-system/css';

type Props = {
  className: string;
} & Omit<ComponentPropsWithoutRef<'svg'>, 'width' | 'height' | 'color'>;

const LoadingDotsIcon = ({ className, ...props }: Props) => (
  <svg className={className} {...props}>
    <circle className={styles.dot} cx='3.8' cy='12' r='3' />
    <circle className={styles.dot} cx='12' cy='12' r='3' style={{ animationDelay: '0.15s' }} />
    <circle className={styles.dot} cx='20.2' cy='12' r='3' style={{ animationDelay: '0.3s' }} />
  </svg>
);

const styles = {
  dot: css({
    opacity: 0.3,
    animation: 'loadingDot 1.3s ease-in-out infinite',
    _motionReduce: {
      animation: 'none',
      opacity: 1,
    },
  }),
};

export default LoadingDotsIcon;
