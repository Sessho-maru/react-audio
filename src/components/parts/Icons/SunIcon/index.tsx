import type { ComponentPropsWithoutRef } from 'react';

type Props = {
  className: string;
} & Omit<ComponentPropsWithoutRef<'svg'>, 'width' | 'height' | 'color'>;

const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

const SunIcon = ({ className, ...props }: Props) => (
  <svg className={className} {...props}>
    <circle cx='12' cy='12' r='4.5' />
    {RAY_ANGLES.map((angle) => (
      <rect
        key={angle}
        x='11'
        y='1'
        width='2'
        height='3.5'
        rx='1'
        transform={`rotate(${angle} 12 12)`}
      />
    ))}
  </svg>
);

export default SunIcon;
