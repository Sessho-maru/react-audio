import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { PlayerContext } from './context';
import { useMusicLibrary } from '@/hooks/useMusicLibrary';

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

  useEffect(() => {
    nowAudioRef.current.loop = isRepeat;
  }, [isRepeat]);

  useEffect(() => {
    if (isNowPlaying) {
      forward(nowIndex);
    }
  }, [nowIndex]);

  useEffect(() => {
    const audio = nowAudioRef.current;

    const handleEnded = () => {
      if (queue.length > 0) {
        const [next, ...rest] = queue;

        setQueue(rest);

        if (next === nowIndex) {
          audio.currentTime = 0;
          audio.play();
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

    audio.addEventListener('ended', handleEnded);
    return () => audio.removeEventListener('ended', handleEnded);
  }, [nowIndex, tracks.length, queue]);

  const forward = (now: number) => {
    nowAudioRef.current.src = URL.createObjectURL(tracks[now].file);
    nowAudioRef.current.play();
  };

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

  const toggleQueue = useCallback((cardIndex: number) => {
    setQueue((queue) =>
      queue.includes(cardIndex)
        ? queue.filter((index) => index !== cardIndex)
        : [...queue, cardIndex],
    );
  }, []);

  const play = useCallback((cardIndex: number) => {
    setIsNowPlaying(true);
    setNowIndex(cardIndex);
    setQueue((queue) => queue.filter((index) => index !== cardIndex));
  }, []);

  const stop = useCallback(() => {
    nowAudioRef.current.pause();
    nowAudioRef.current.removeAttribute('src');
    nowAudioRef.current.load();
    setIsNowPlaying(false);
    setNowIndex(-1);
  }, [nowAudioRef]);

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
        reset: () => { setQueue([]); reset(); },
      }}
    >
      {children}
      <input {...inputProps} />
    </PlayerContext>
  );
};
