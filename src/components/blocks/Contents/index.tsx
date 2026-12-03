import { Route, Routes } from 'react-router';
import { css } from '@styled-system/css';
import { usePlayer } from '@/hooks/usePlayer';
import Curation from '@/components/blocks/Curation';
import MusicLibraryButton from '@/components/composites/MusicLibraryButton';

const Contents = () => {
  const { openAdd, openNew, nowMetadata } = usePlayer();

  return (
    <div className={styles.root}>
      <Routes>
        <Route path='/' element={!!nowMetadata && <Curation metadataList={Array(7).fill(nowMetadata.common)}/>} />
      </Routes>
      <MusicLibraryButton onAdd={openAdd} onNew={openNew} />
    </div>
  );
};

const styles = {
  root: css({
    paddingInline: 'inset.lg',
    paddingBlock: 'inset.sm',
    display: 'block',
    overflow: 'auto',
    height: 'full',
  }),
};

export default Contents;
