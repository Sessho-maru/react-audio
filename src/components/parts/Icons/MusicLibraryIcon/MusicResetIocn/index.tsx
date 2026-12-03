import type { ComponentPropsWithoutRef } from 'react';

type Props = {
  className: string;
} & Omit<ComponentPropsWithoutRef<'svg'>, 'width' | 'height' | 'color'>;

const MusicResetIcon = ({ className, fill = 'currentColor', ...props }: Props) => (
  <svg
    className={className}
    stroke={fill}
    fill='none'
    strokeWidth='2.9'
    strokeLinecap='round'
    strokeLinejoin='round'
    {...props}
  >
    <path d='M21.5 10.2a9.5 9.5 0 1 0-2.75 8.55l2.75-3.25' />
    <path d='M16.3 15.5h5.2v5.2' />
  </svg>
);

export default MusicResetIcon;
