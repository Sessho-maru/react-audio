import type { ComponentPropsWithoutRef } from 'react';

type Props = {
  className: string;
  isNowPlaying: boolean;
} & Omit<ComponentPropsWithoutRef<'svg'>, 'width' | 'height' | 'color'>;

const PlaybackIcon = ({ className, isNowPlaying, fill, ...props }: Props) => {
  const Play = () => (
    <path
      d='M8.86 6.1v11.8l9.27-5.9z'
      stroke={fill ?? 'currentColor'}
      strokeWidth='2.2'
      strokeLinejoin='round'
    />
  );
  const Pause = () => (
    <path
      d='M9 6.1v11.8M15 6.1v11.8'
      fill='none'
      stroke={fill ?? 'currentColor'}
      strokeWidth='2.2'
      strokeLinecap='round'
    />
  );

  return (
    <svg className={className} fill={fill} {...props}>
      {isNowPlaying ? <Pause /> : <Play />}
    </svg>
  );
};

export default PlaybackIcon;
