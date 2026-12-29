import '@/waves.css';
import { useEffect, useRef, useState } from 'react';
import { css } from '@styled-system/css';
import { usePlayer } from '@/hooks/usePlayer';
import PlaybackButton from '@/components/composites/PlaybackButton';
import Button from '@/components/parts/Button';
import Flex from '@/components/parts/Flex';
import SearchIcon from '@/components/parts/Icons/SearchIcon';
import NowPlaying from '@/components/composites/NowPlaying';
import Search, { type SearchField } from '@/components/composites/Search';

const Control = () => {
  const { togglePlayback, nowTrack } = usePlayer();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  // TODO: 검색 로직 연결 전까지 임시로 Control 안에 둠
  const [keyword, setKeyword] = useState('');
  const [fields, setFields] = useState<SearchField[]>(['artist', 'title', 'album']);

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
        onClick={() => setIsSearchOpen((open) => !open)}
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
          onKeywordChange={setKeyword}
          onFieldsChange={setFields}
          inputRef={searchInputRef}
        />
      ) : (
        <NowPlaying metadata={nowTrack?.metadata ?? null} />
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
