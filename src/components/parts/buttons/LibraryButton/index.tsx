import { css } from '@styled-system/css'
import { useState } from 'react'

type Props = {
  onAdd?: () => void
  onNew?: () => void
}

const LibraryButton = ({ onAdd, onNew }: Props) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className={styles.root}
      onFocus={() => setIsOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false)
        }
      }}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={(event) => {
        if (!event.currentTarget.contains(document.activeElement)) {
          setIsOpen(false)
        }
      }}
    >
      <button
        type="button"
        aria-label="곡 추가 메뉴"
        aria-expanded={isOpen}
        className={styles.trigger}
        onClick={() => setIsOpen(true)}
      >
        <svg
          viewBox="0 0 24 24"
          className={styles.icon}
        >
          <path
            fill="currentColor"
            strokeWidth="0.5"
            d="M12.15 15.675c0.68335 0 1.26665 -0.23685 1.75 -0.7105 0.48335 -0.47365 0.725 -1.0535 0.725 -1.7395v-6.3h2.15c0.2125 0 0.39065 -0.07235 0.5345 -0.217 0.14365 -0.1445 0.2155 -0.32365 0.2155 -0.5375 0 -0.21365 -0.07185 -0.39135 -0.2155 -0.533 -0.14385 -0.14165 -0.322 -0.2125 -0.5345 -0.2125h-2.4c-0.2125 0 -0.3906 0.07185 -0.53425 0.2155 -0.14385 0.14385 -0.21575 0.322 -0.21575 0.5345V11.35c-0.18335 -0.15 -0.40265 -0.26665 -0.658 -0.35 -0.25535 -0.08335 -0.52765 -0.125 -0.817 -0.125 -0.651 0 -1.20125 0.2281 -1.65075 0.68425 -0.4495 0.456 -0.67425 1.01435 -0.67425 1.675 0 0.6605 0.22475 1.2324 0.67425 1.71575 0.4495 0.48335 0.99975 0.725 1.65075 0.725ZM6.5 19c-0.4 0 -0.75 -0.15 -1.05 -0.45 -0.3 -0.3 -0.45 -0.65 -0.45 -1.05V3.5c0 -0.4 0.15 -0.75 0.45 -1.05 0.3 -0.3 0.65 -0.45 1.05 -0.45h14c0.4 0 0.75 0.15 1.05 0.45 0.3 0.3 0.45 0.65 0.45 1.05v14c0 0.4 -0.15 0.75 -0.45 1.05 -0.3 0.3 -0.65 0.45 -1.05 0.45H6.5Zm0 -1.5h14V3.5H6.5v14Zm-3 4.5c-0.4 0 -0.75 -0.15 -1.05 -0.45 -0.3 -0.3 -0.45 -0.65 -0.45 -1.05V5.75c0 -0.2125 0.072335 -0.39065 0.217 -0.5345 0.1445 -0.14365 0.323665 -0.2155 0.5375 -0.2155 0.213665 0 0.391335 0.07185 0.533 0.2155 0.141665 0.14385 0.2125 0.322 0.2125 0.5345V20.5h14.75c0.2125 0 0.39065 0.07235 0.5345 0.217 0.14365 0.1445 0.2155 0.32365 0.2155 0.5375 0 0.21365 -0.07185 0.39135 -0.2155 0.533 -0.14385 0.14165 -0.322 0.2125 -0.5345 0.2125H3.5Z"
          />
        </svg>
      </button>
      <ul
        className={styles.actions}
        data-open={isOpen}
      >
        <li>
          <button
            type="button"
            className={styles.action}
            data-action="add"
            data-open={isOpen}
            aria-label="곡 추가"
            onClick={onAdd}
          >
            <span>ADD</span>
          </button>
        </li>
        <li>
          <button
            type="button"
            className={styles.action}
            data-action="new"
            data-open={isOpen}
            aria-label="새 곡 목록"
            onClick={onNew}
          >
            <span>NEW</span>
          </button>
        </li>
      </ul>
    </div>
  )
}

const floatingButton = css.raw({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '50%',
  overflow: 'hidden',
  color: 'white',
  cursor: 'pointer',
  fontSize: '13px',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.3), 0 2px 4px -1px rgba(0,0,0,0.24)',
  _focusVisible: {
    outline: 'none',
    border: 'border.focus.button',
  },
})

const styles = {
  root: css({
    position: 'fixed',
    right: '23px',
    bottom: '23px',
    paddingTop: '15px',
  }),
  trigger: css({
    ...floatingButton,
    alignItems: 'center',
    minWidth: '60px',
    minHeight: '60px',
    backgroundColor: 'app.secondary',
  }),
  icon: css({
    width: '32px',
    height: '32px',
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
  action: css({
    ...floatingButton,
    minWidth: '50px',
    minHeight: '50px',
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

export default LibraryButton
