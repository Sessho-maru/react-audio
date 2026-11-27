import '@/waves.css'
import { css } from "@styled-system/css"

const PlaybackButton = () => (
  <button
    type="button"
    aria-label="playback"
    className={`${playButtonStyles.root} waves-effect waves-light`}
  >
    <svg
      className={playButtonStyles.icon}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  </button>
)

const playButtonStyles = {
  root: css({
    backgroundColor: 'app.primary',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '[5.2vw]',
    height: '[5.2vw]',
    minWidth: '[80px]',
    minHeight: '[80px]',
    marginLeft: '[15px]',
    borderRadius: '[50%]',
    color: 'white',
    cursor: 'pointer',
    boxShadow: '[0 4px 6px -1px rgba(0,0,0,0.3), 0 2px 4px -1px rgba(0,0,0,0.24)]',
    _focusVisible: {
      borderColor: 'app.secondary',
      outline: 'none',
      borderWidth: '[2px]',
      borderStyle: 'solid',
    },
  }),
  icon: css({
    width: '[4vw]',
    height: '[4vw]',
    minWidth: '[60px]',
    minHeight: '[60px]',
  }),
}

export default PlaybackButton;