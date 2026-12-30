import { useEffect, useRef, type PointerEvent, type RefObject } from 'react';
import { css } from '@styled-system/css';

type Props = {
  scrollRef: RefObject<HTMLElement | null>;
  contentRef: RefObject<HTMLElement | null>;
};

const DotScrollbar = ({ scrollRef, contentRef }: Props) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollRef.current;
    const content = contentRef.current;
    const track = trackRef.current;
    const thumb = thumbRef.current;

    if (!scroller || !content || !track || !thumb) return;

    const update = () => {
      const maxScroll = scroller.scrollHeight - scroller.clientHeight;
      const progress = maxScroll > 0 ? scroller.scrollTop / maxScroll : 0;

      track.dataset.scrollable = String(maxScroll > 0);
      thumb.style.transform = `translateY(${progress * (track.clientHeight - thumb.offsetHeight)}px)`;
    };

    update();
    scroller.addEventListener('scroll', update, { passive: true });

    const observer = new ResizeObserver(update);
    observer.observe(scroller);
    observer.observe(content);

    return () => {
      scroller.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, [scrollRef, contentRef]);

  const scrollToPointer = (clientY: number) => {
    const scroller = scrollRef.current;
    const track = trackRef.current;
    const thumb = thumbRef.current;

    if (!scroller || !track || !thumb) return;

    const { top, height } = track.getBoundingClientRect();
    const ratio = (clientY - top - thumb.offsetHeight / 2) / (height - thumb.offsetHeight);

    scroller.scrollTop =
      Math.min(Math.max(ratio, 0), 1) * (scroller.scrollHeight - scroller.clientHeight);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    scrollToPointer(event.clientY);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      scrollToPointer(event.clientY);
    }
  };

  return (
    <div
      ref={trackRef}
      className={styles.track}
      aria-hidden='true'
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
    >
      <div ref={thumbRef} className={styles.thumb} />
    </div>
  );
};

const styles = {
  track: css({
    position: 'absolute',
    top: 'inset.md',
    bottom: 'inset.md',
    right: '6px',
    width: '16px',
    opacity: 0,
    pointerEvents: 'none',
    transition: 'opacity 150ms',
    touchAction: 'none',
    cursor: 'pointer',
    '&[data-scrollable="true"]': {
      opacity: 1,
      pointerEvents: 'auto',
    },
  }),
  thumb: css({
    width: '10px',
    height: '10px',
    marginInline: 'auto',
    borderRadius: 'circle',
    backgroundColor: 'app.label/50',
    transition: 'background-color 150ms',
    '[data-scrollable="true"]:hover > &, [data-scrollable="true"]:active > &': {
      backgroundColor: 'app.label',
    },
  }),
};

export default DotScrollbar;
