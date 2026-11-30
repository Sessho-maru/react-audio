import { css } from '@styled-system/css'

const Aside = () => (
  <div className={styles.root}>ASIDE_COMES_HERE</div>
)

const styles = {
  root: css({
    borderRight: 'border.default',
    backgroundColor: 'background.aside',
    paddingInline: 'inset.md',
    height: 'full',
  }),
}

export default Aside
