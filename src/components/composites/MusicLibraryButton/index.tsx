import '@/waves.css';
import { css } from '@styled-system/css';
import { useState } from 'react';
import Button from '@/components/parts/Button';
import MusicLibraryIcon from '@/components/parts/Icons/MusicLibraryIcon';
import MusicAddIcon from '@/components/parts/Icons/MusicLibraryIcon/MusicAddIcon';
import MusicResetIcon from '@/components/parts/Icons/MusicLibraryIcon/MusicResetIcon';
import LoadingDotsIcon from '@/components/parts/Icons/LoadingDotsIcon';
import { usePlayer } from '@/hooks/usePlayer';

const MusicLibraryButton = () => {
  const { add, reset, isLibraryLoading } = usePlayer();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={styles.root}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <Button
        priority='second'
        type='circle'
        size='md'
        className='waves-effect waves-light'
        aria-expanded={isOpen}
        aria-busy={isLibraryLoading}
        icon={(props) => (isLibraryLoading ? <LoadingDotsIcon {...props} /> : <MusicLibraryIcon {...props} />)}
        aria-label={isLibraryLoading ? 'library options (loading)' : 'library options'}
      />
      <ul className={styles.options} data-open={isOpen}>
        <li>
          <Button
            priority='third'
            type='circle'
            size='sm'
            css={styles.add}
            className='waves-effect waves-light'
            data-open={isOpen}
            onClick={add}
            icon={(props) => <MusicAddIcon {...props} />}
            aria-label='add music'
          />
        </li>
        <li>
          <Button
            priority='destructive'
            type='circle'
            size='sm'
            css={styles.new}
            className='waves-effect waves-light'
            data-open={isOpen}
            onClick={reset}
            icon={(props) => <MusicResetIcon {...props} />}
            aria-label='reset curation'
          />
        </li>
      </ul>
    </div>
  );
};

const actionButton = {
  color: 'white',
  opacity: 0,
  transform: 'scale(0.4) translateY(40px)',
  transition:
    'opacity 175ms cubic-bezier(0.25,0.46,0.45,0.94), transform 175ms cubic-bezier(0.25,0.46,0.45,0.94)',
  '&[data-open="true"]': {
    opacity: 1,
    transform: 'scale(1) translateY(0)',
    transitionDuration: '275ms',
    transitionTimingFunction: 'cubic-bezier(0.455,0.03,0.515,0.955)',
  },
};

const styles = {
  root: css({
    position: 'fixed',
    right: '23px',
    bottom: '23px',
    paddingTop: '15px',
  }),
  options: css({
    position: 'absolute',
    left: '3px',
    right: '0',
    margin: '0',
    padding: '0',
    bottom: '65px',
    listStyleType: 'none',
    textAlign: 'center',
    visibility: 'hidden',
    pointerEvents: 'none',
    transition: 'visibility 0s linear 175ms',
    '&[data-open="true"]': {
      visibility: 'visible',
      pointerEvents: 'auto',
      transitionDelay: '0ms',
    },
    '& > li': {
      marginBottom: '12px',
    },
  }),
  add: css.raw({
    ...actionButton,
  }),
  new: css.raw({
    ...actionButton,
  }),
};

export default MusicLibraryButton;
