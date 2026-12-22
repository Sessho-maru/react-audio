import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PlayerContext, type Cue } from './context';
import { useMusicLibrary } from '@/hooks/useMusicLibrary';
import { parseBlob } from 'music-metadata';

export const PlayerProvider = ({ children }: { children: ReactNode }) => {
  const [currentCue, setCurrentCue] = useState<Cue>({ now: -1, next: -1 });
  const [isRepeat, setIsRepeat] = useState<boolean>(false);
  const [isNowPlaying, setIsNowPlaying] = useState<boolean>(false);

  const pausedAtRef = useRef<number>(0);
  const timeoutRef = useRef<number>(0);

  const updateCue = (cue: Cue) => setCurrentCue({ ...cue });
  const updateIsRepeat = (boolean: boolean) => setIsRepeat(boolean);
  const updateIsNowPlaying = (boolean: boolean) => setIsNowPlaying(boolean);

  const {
    filesRef,
    nowAudioRef,
    metadataList,
    nowMetadata,
    updateNowMetadata,
    add,
    reset,
    inputProps,
  } = useMusicLibrary({
    isNowPlaying,
    updateCue,
    updateIsNowPlaying,
  });

  useEffect(() => {
    return () => {
      clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (isNowPlaying) {
      forward(currentCue.now);
    }
  }, [currentCue]);

  useEffect(() => {
    if (isNowPlaying) {
      cueNext(nowAudioRef.current.currentTime);
    }
  }, [metadataList, isRepeat]);

  const forward = async (now: number) => {
    updateNowMetadata(await parseBlob(filesRef.current[now]));

    pausedAtRef.current = 0;
    nowAudioRef.current.src = URL.createObjectURL(filesRef.current[now]);
    nowAudioRef.current.play();

    await new Promise<void>((resolve) => setTimeout(resolve, 100));

    cueNext();
  };

  const cueNext = (timeElapsed: number = 0) => {
    clearTimeout(timeoutRef.current);
    pausedAtRef.current = 0;

    timeoutRef.current = setTimeout(
      () => {
        if (currentCue.next > filesRef.current.length - 1) {
          stop();
        }

        if (isRepeat) {
          nowAudioRef.current.currentTime = 0;
          nowAudioRef.current.play();
          cueNext();

          return;
        }

        setCurrentCue((prev) => ({ now: prev.next, next: prev.next + 1 }));
      },
      (nowAudioRef.current.duration - timeElapsed) * 1000,
    );
  };

  const togglePlayback = () => {
    if (!nowAudioRef.current) {
      return;
    }

    switch (isNowPlaying) {
      case true: {
        clearTimeout(timeoutRef.current);

        nowAudioRef.current.pause();
        pausedAtRef.current = nowAudioRef.current.currentTime;

        setIsNowPlaying(false);
        break;
      }
      case false: {
        if (nowAudioRef.current.src) {
          nowAudioRef.current.play();
          cueNext(pausedAtRef.current);
          setIsNowPlaying(true);
        }
        break;
      }
    }
  };

  const stop = () => {
    nowAudioRef.current.pause();
    nowAudioRef.current.src = '';
    setIsNowPlaying(false);
  };

  return (
    <PlayerContext
      value={{
        currentCue,
        isRepeat,
        isNowPlaying,
        nowMetadata,
        metadataList,
        updateIsNowPlaying,
        updateIsRepeat,
        togglePlayback,
        updateCue,
        stop,
        add,
        reset,
      }}
    >
      {children}
      <input {...inputProps} />
    </PlayerContext>
  );
};
