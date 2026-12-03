import { Route, Routes } from 'react-router';
import { css } from '@styled-system/css';
import { usePlayer } from '@/hooks/usePlayer';
import Curation from '@/components/blocks/Curation';
import MusicLibraryButton from '@/components/composites/MusicLibraryButton';

const Contents = () => {
  const { add, reset, nowMetadata, metadataList } = usePlayer();

  const displayMetadataList = metadataList.length > 0
    ? metadataList.map(({ common }) => common)
    : nowMetadata
      ? [nowMetadata.common]
      : [];

  return (
    <div className={styles.root}>
      <Routes>
        <Route path='/' element={!!displayMetadataList.length && <Curation metadataList={displayMetadataList} gridSize={4}/>} />
      </Routes>
      <MusicLibraryButton onAdd={add} onReset={reset} />
    </div>
  );
};

const styles = {
  root: css({
    paddingInline: 'inset.lg',
    paddingBlock: 'inset.md',
    display: 'block',
    overflow: 'auto',
    height: 'full',
  }),
};

export default Contents;
