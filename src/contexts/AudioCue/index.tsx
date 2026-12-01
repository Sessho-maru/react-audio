import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AudioCueContext, type Cue } from './context';
import { useMusicLibrary } from '@/hooks/useMusicLibrary';

export const AudioCueProvider = ({ children }: { children: ReactNode }) => {
  const [currentCue, setCurrentCue] = useState<Cue>({ now: 0, next: 0 });
  const [isNowPlaying, setIsNowPlaying] = useState<boolean>(false);
  const [isShuffle] = useState<boolean>(false);
  const [isRepeat] = useState<boolean>(false);

  const pausedAtRef = useRef<number>(0);
  const timeoutRef = useRef<number>(0);

  const updateCue = (cue: Cue) => setCurrentCue({ ...cue });

  const { filesRef, nowAudioRef, openAdd, openNew, inputProps, isEmptyAudio } = useMusicLibrary({
    currentCue,
    updateCue,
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

  const forward = async (now: number) => {
    if (pausedAtRef.current !== 0) {
      return;
    }

    nowAudioRef.current.src = URL.createObjectURL(filesRef.current[now]);
    nowAudioRef.current.play();
    pausedAtRef.current = 0;

    await new Promise<void>((resolve) => setTimeout(resolve, 100));

    cueNext();
  };

  const cueNext = (timeElapsed: number = 0) => {
    clearTimeout(timeoutRef.current);

    if (currentCue.next > filesRef.current.length - 1 || currentCue.next === 0) {
      return;
    }

    timeoutRef.current = setTimeout(
      () => {
        switch (true) {
          case isShuffle: {
            break;
          }
          case isRepeat: {
            break;
          }
          default: {
            pausedAtRef.current = 0;
            setCurrentCue((prev) => ({ now: prev.next, next: prev.next + 1 }));
            break;
          }
        }
      },
      ((nowAudioRef.current.duration - timeElapsed) * 1000) / 20,
    );
  };

  const togglePlayback = () => {
    if (isEmptyAudio()) {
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

  return (
    <AudioCueContext
      value={{
        currentCue,
        isNowPlaying,
        togglePlayback,
        updateCue,
        openAdd,
        openNew,
      }}
    >
      {children}
      <input {...inputProps} />
    </AudioCueContext>
  );
};
