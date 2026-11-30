import { css } from '@styled-system/css'
import LibraryButton from '@/components/parts/buttons/LibraryButton'

const Contents = () => (
  <div className={styles.root}>
    <LibraryButton />
  </div>
)

const styles = {
  root: css({
    paddingInline: 'inset.md',
    paddingBlock: 'inset.md',
    display: 'block',
    overflow: 'auto',
    height: 'full',
  }),
}

export default Contents
