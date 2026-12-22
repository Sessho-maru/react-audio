import { useCallback } from 'react';
import type { IPicture } from 'music-metadata';
import { css } from '@styled-system/css';
import { token } from '@styled-system/tokens';

type Props = {
  pictures?: IPicture[];
  alt: string;
};

const AlbumCover = ({ pictures, alt }: Props) => {
  const picture = pictures?.[0];
  const setArtworkRef = useCallback(
    (image: HTMLImageElement | null) => {
      if (!image || !picture) return;

      const blob = new Blob([new Uint8Array(picture.data)], { type: picture.format });
      const url = URL.createObjectURL(blob);
      image.src = url;

      return () => URL.revokeObjectURL(url);
    },
    [picture],
  );

  return (
    <div className={styles.root}>
      {picture ? <img ref={setArtworkRef} className={styles.image} alt={alt} /> : <Fallback />}
    </div>
  );
};

const Fallback = () => (
  <svg fill='none' viewBox='-1.715 -1.715 48 48'>
    <g>
      <path
        stroke={token.var('colors.lightGrey')}
        stroke-linecap='round'
        stroke-linejoin='round'
        d='m4.775357142857143 39.794642857142854 35.01928571428571 0c1.7582864999999999 0 3.1835714285714283 -1.4252849285714284 3.1835714285714283 -3.1835714285714283l0 -28.652142857142856c0 -1.758254664285714 -1.4252849285714284 -3.1835714285714283 -3.1835714285714283 -3.1835714285714283l-35.01928571428571 0c-1.7582387464285714 0 -3.1835714285714283 1.425316764285714 -3.1835714285714283 3.1835714285714283l0 28.652142857142856c0 1.7582864999999999 1.425332682142857 3.1835714285714283 3.1835714285714283 3.1835714285714283Z'
        stroke-width='3.43'
      ></path>
      <path
        stroke={token.var('colors.lightGrey')}
        stroke-linecap='round'
        stroke-linejoin='round'
        d='M31.039821428571425 20.693214285714284c-2.637366078571428 0 -4.775357142857143 -2.137991064285714 -4.775357142857143 -4.775357142857143s2.137991064285714 -4.775357142857143 4.775357142857143 -4.775357142857143c2.637270571428571 0 4.775357142857143 2.137991064285714 4.775357142857143 4.775357142857143s-2.138086571428571 4.775357142857143 -4.775357142857143 4.775357142857143Z'
        stroke-width='3.43'
      ></path>
      <path
        stroke={token.var('colors.lightGrey')}
        stroke-linecap='round'
        stroke-linejoin='round'
        d='M36.89918464285714 39.794642857142854 13.873335735714283 16.768921292857144 1.604414942142857 29.037832535714283'
        stroke-width='3.43'
      ></path>
    </g>
  </svg>
);

const styles = {
  root: css({
    overflow: 'hidden',
  }),
  image: css({
    display: 'block',
    width: 'full',
    aspectRatio: 'square',
    objectFit: 'cover',
    transform: 'scale(1.005)',
  }),
};

export default AlbumCover;
