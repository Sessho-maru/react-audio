import type { ComponentPropsWithoutRef } from 'react';

type Props = {
  className: string;
} & Omit<ComponentPropsWithoutRef<'svg'>, 'width' | 'height' | 'color'>;

const MusicAddIcon = ({ className, ...props }: Props) => (
  <svg className={className} {...props}>
    <path
      d='M5.55 0a1.28 1.28 0 0 1 1.28 1.28v2.99h2.99a1.28 1.28 0 1 1 0 2.56H6.83v2.99a1.28 1.28 0 1 1-2.56 0V6.83H1.28a1.28 1.28 0 0 1 0-2.56h2.99V1.28A1.28 1.28 0 0 1 5.55 0Z'
    />
    <path d='M15.89 3.4c4.3 0 7.8 3.4 8.1 7.85a1.28 1.28 0 0 1-2.55.17c-.2-2.55-1.9-4.8-4.3-5.36v13.46a4.31 4.31 0 1 1-2.56-3.94V4.68a1.28 1.28 0 0 1 1.31-1.28Z' />
  </svg>
);

export default MusicAddIcon;
