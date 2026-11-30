import '@/waves.css'
import { css } from '@styled-system/css'
import { useState } from 'react'
import Button from '@/components/parts/Button'
import MusicLibraryIcon from '@/components/parts/Icons/MusicLibraryIcon'

type Props = {
  onAdd?: () => void
  onNew?: () => void
}

const MusicLibraryButton = ({ onAdd, onNew }: Props) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className={styles.root}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <Button
        priority="second"
        shape="circle"
        size="md"
        className="waves-effect waves-light"
        aria-expanded={isOpen}
        icon={(props) => <MusicLibraryIcon {...props} />}
        aria-label="library options"
      />
      <ul
        className={styles.actions}
        data-open={isOpen}
      >
        <li>
          <Button
            priority="second"
            shape="circle"
            size="sm"
            css={styles.action}
            className="waves-effect waves-light"
            data-action="add"
            data-open={isOpen}
            onClick={onAdd}
            aria-label="add music"
          >
            <span>ADD</span>
          </Button>
        </li>
        <li>
          <Button
            priority="second"
            shape="circle"
            size="sm"
            css={styles.action}
            className="waves-effect waves-light"
            data-action="new"
            data-open={isOpen}
            onClick={onNew}
            aria-label="add music with flush"
          >
            <span>NEW</span>
          </Button>
        </li>
      </ul>
    </div>
  )
}

const styles = {
  root: css({
    position: 'fixed',
    right: '23px',
    bottom: '23px',
    paddingTop: '15px',
  }),
  actions: css({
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
  action: css.raw({
    color: 'white',
    opacity: 0,
    transform: 'scale(0.4) translateY(40px)',
    transition: 'opacity 175ms cubic-bezier(0.25,0.46,0.45,0.94), transform 175ms cubic-bezier(0.25,0.46,0.45,0.94)',
    '&[data-open="true"]': {
      opacity: 1,
      transform: 'scale(1) translateY(0)',
      transitionDuration: '275ms',
      transitionTimingFunction: 'cubic-bezier(0.455,0.03,0.515,0.955)',
    },
    '&[data-action="add"]': {
      backgroundColor: '#2196f3',
    },
    '&[data-action="new"]': {
      backgroundColor: '#4caf50',
    },
  }),
}

export default MusicLibraryButton
