import type { ComponentPropsWithoutRef } from 'react';

type Props = {
  className: string;
} & Omit<ComponentPropsWithoutRef<'svg'>, 'width' | 'height' | 'color'>;

const SearchIcon = ({ className, ...props }: Props) => (
  <svg className={className} {...props}>
    <path d='M9.25 2.1a7.15 7.15 0 0 1 5.742 11.418l6.545 6.545a1.1 1.1 0 0 1-1.551 1.551l-6.545-6.545A7.15 7.15 0 1 1 9.25 2.1Zm0 2.2a4.95 4.95 0 1 0 0 9.9 4.95 4.95 0 0 0 0-9.9Z' />
  </svg>
);

export default SearchIcon;
