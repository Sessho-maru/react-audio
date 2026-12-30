import '@/waves.css';
import { useEffect, useRef, useState } from 'react';
import { css } from '@styled-system/css';
import { usePlayer } from '@/hooks/usePlayer';
import PlaybackButton from '@/components/composites/PlaybackButton';
import Button from '@/components/parts/Button';
import Flex from '@/components/parts/Flex';
import SearchIcon from '@/components/parts/Icons/SearchIcon';
import NowPlaying from '@/components/composites/NowPlaying';
import Search from '@/components/composites/Search';
import type { SearchField } from '@/hooks/useTrackSearch';

type Props = {
  keyword: string;
  fields: SearchField[];
  onKeywordChange: (keyword: string) => void;
  onFieldsChange: (fields: SearchField[]) => void;
  onRevealNowPlaying: () => void;
};

const Control = ({
  keyword,
  fields,
  onKeywordChange,
  onFieldsChange,
  onRevealNowPlaying,
}: Props) => {
  const { togglePlayback, nowTrack } = usePlayer();

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      searchInputRef.current?.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'F3') {
        event.preventDefault();

        if (isSearchOpen) {
          searchInputRef.current?.focus();
        } else {
          setIsSearchOpen(true);
        }
        return;
      }

      if (event.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen]);

  return (
    <Flex css={styles.root} align='center' gap='lg'>
      <Button
        priority='ghost'
        type='circle'
        size='xs'
        css={styles.searchButton}
        className='waves-effect waves-light'
        icon={(props) => <SearchIcon {...props} />}
        onClick={() => (isSearchOpen ? setIsSearchOpen(false) : setIsSearchOpen(true))}
        aria-label='toggle search'
        aria-expanded={isSearchOpen}
        aria-keyshortcuts='F3'
      />
      <PlaybackButton
        onTogglePlayback={() => {
          togglePlayback();
        }}
      />
      {isSearchOpen ? (
        <Search
          keyword={keyword}
          fields={fields}
          onKeywordChange={onKeywordChange}
          onFieldsChange={onFieldsChange}
          inputRef={searchInputRef}
        />
      ) : (
        <NowPlaying metadata={nowTrack?.metadata ?? null} onTitleClick={onRevealNowPlaying} />
      )}
    </Flex>
  );
};

const styles = {
  root: css.raw({
    position: 'relative',
    borderBottom: 'border.default',
    paddingInline: 'inset.xs',
    height: 'full',
  }),
  searchButton: css.raw({
    position: 'absolute',
    top: '2px',
    left: '2px',
    zIndex: 1,
    '& svg': {
      fill: 'app.accent/50',
      transition: 'fill 150ms',
    },
    _hover: {
      '& svg': { fill: 'app.accent' },
    },
    _focusVisible: {
      '& svg': { fill: 'app.accent' },
    },
    _expanded: {
      '& svg': { fill: 'app.accent' },
    },
  }),
};

export default Control;
