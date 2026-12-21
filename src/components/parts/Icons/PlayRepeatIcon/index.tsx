import type { ComponentPropsWithoutRef } from 'react';

type Props = {
  className: string;
} & Omit<ComponentPropsWithoutRef<'svg'>, 'width' | 'height' | 'color'>;

const PlayRepeatIcon = ({ className, fill = 'currentColor', ...props }: Props) => (
  <svg
    className={className}
    stroke={fill}
    fill='none'
    strokeWidth='1.6'
    strokeLinecap='round'
    strokeLinejoin='round'
    {...props}
  >
    <path d='M1.2 14.6V11a3 3 0 0 1 3-3h9.9' />
    <path d='M10.4 4.4 14.1 8l-3.7 3.6' />
    <path d='M17.7 14.7v1.6a3 3 0 0 1-3 3h-11' />
    <path d='M7.3 15.7l-3.6 3.6 3.6 3.6' />
    <path d='M16.2 3.9c1.9 0 3.1-.9 3.1-2.7v10.2' />
    <path d='M16.2 11.4h6.6' />
  </svg>
);

export default PlayRepeatIcon;
