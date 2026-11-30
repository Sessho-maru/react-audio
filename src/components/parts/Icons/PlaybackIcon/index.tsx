import type { ComponentPropsWithoutRef } from 'react'

type Props = {
  className: string;
} & Omit<ComponentPropsWithoutRef<'svg'>, 'width' | 'height' | 'color'>

const PlaybackIcon = ({className, ...props }: Props) => (
  <svg
    className={className}
    {...props}
  >
    <path d="M8 5v14l11-7z" />
  </svg>
)

export default PlaybackIcon
