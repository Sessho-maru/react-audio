import { useCallback, useEffect, useEffectEvent, useState, type ReactNode } from 'react';
import { PlayerContext } from './context';
import { useMusicLibrary } from '@/hooks/useMusicLibrary';

const RESTART_THRESHOLD_SECONDS = 1;

export const PlayerProvider = ({ children }: { children: ReactNode }) => {
  const [nowIndex, setNowIndex] = useState<number>(-1);
  const [isRepeat, setIsRepeat] = useState<boolean>(false);
  const [isNowPlaying, setIsNowPlaying] = useState<boolean>(false);
  const [queue, setQueue] = useState<number[]>([]);

  const updateNowIndex = (index: number) => setNowIndex(index);
  const updateIsRepeat = (boolean: boolean) => setIsRepeat(boolean);
  const updateIsNowPlaying = (boolean: boolean) => setIsNowPlaying(boolean);

  const { nowAudioRef, tracks, isLibraryLoading, add, reset, inputProps } = useMusicLibrary({
    isNowPlaying,
    updateNowIndex,
    updateIsNowPlaying,
  });

  const nowTrack = tracks[nowIndex] ?? null;

  const onEnded = useEffectEvent(() => fwd());

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (!event.altKey || event.repeat) return;
    
    switch(event.code) {
      case "Period": {
        event.preventDefault();
        fwd();
        break;
      }
      case "Comma" : {
        event.preventDefault();                
        prev();
        break;
      }
    }
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => onKeyDown(event);

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    nowAudioRef.current.loop = isRepeat;
  }, [isRepeat]);

  useEffect(() => {
    if (isNowPlaying) {
      nowAudioRef.current.src = URL.createObjectURL(tracks[nowIndex].file);
      nowAudioRef.current.play();
    }
  }, [nowIndex]);

  useEffect(() => {
    const audio = nowAudioRef.current;
    const handleEnded = () => onEnded();

    audio.addEventListener('ended', handleEnded);
    return () => audio.removeEventListener('ended', handleEnded);
  }, [nowAudioRef]);

  const loopOnce = () => {
    nowAudioRef.current.currentTime = 0;
    nowAudioRef.current.play();
  };

  const fwd = () => {
    if (nowIndex < 0) return;
    setIsNowPlaying(true);

    if (queue.length > 0) {
      const [next, ...rest] = queue;
      setQueue(rest);

      if (next === nowIndex) {
        loopOnce();
      } else {
        setNowIndex(next);
      }
      return;
    }

    const next = nowIndex + 1;

    if (next > tracks.length - 1) {
      stop();
      return;
    }

    setNowIndex(next);
  };

  const prev = () => {
    if (nowIndex < 0) return;
    setIsNowPlaying(true);

    if (nowIndex === 0 || nowAudioRef.current.currentTime > RESTART_THRESHOLD_SECONDS) {
      loopOnce();
      return;
    }

    setNowIndex(nowIndex - 1);
  };

  const play = useCallback((cardIndex: number) => {
    setIsNowPlaying(true);
    setNowIndex(cardIndex);
  }, []);

  const stop = useCallback(() => {
    nowAudioRef.current.pause();
    nowAudioRef.current.removeAttribute('src');
    nowAudioRef.current.load();
    setIsNowPlaying(false);
    setNowIndex(-1);
  }, [nowAudioRef]);

  const toggleQueue = useCallback((cardIndex: number) => {
    setQueue((queue) =>
      queue.includes(cardIndex)
        ? queue.filter((index) => index !== cardIndex)
        : [...queue, cardIndex],
    );
  }, []);

  const togglePlayback = () => {
    if (!nowAudioRef.current) {
      return;
    }

    switch (isNowPlaying) {
      case true: {
        nowAudioRef.current.pause();
        setIsNowPlaying(false);
        break;
      }
      case false: {
        if (nowAudioRef.current.src) {
          nowAudioRef.current.play();
          setIsNowPlaying(true);
        }
        break;
      }
    }
  };

  return (
    <PlayerContext
      value={{
        nowIndex,
        isRepeat,
        isNowPlaying,
        tracks,
        nowTrack,
        queue,
        isLibraryLoading,
        updateIsNowPlaying,
        updateIsRepeat,
        togglePlayback,
        play,
        stop,
        toggleQueue,
        add,
        reset: () => {
          setQueue([]);
          reset();
        },
      }}
    >
      {children}
      <input {...inputProps} />
    </PlayerContext>
  );
};
