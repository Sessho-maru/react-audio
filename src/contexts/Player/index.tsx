import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { PlayerContext, type Cue } from './context';
import { useMusicLibrary } from '@/hooks/useMusicLibrary';

export const PlayerProvider = ({ children }: { children: ReactNode }) => {
  const [currentCue, setCurrentCue] = useState<Cue>({ now: -1, next: -1 });
  const [isRepeat, setIsRepeat] = useState<boolean>(false);
  const [isNowPlaying, setIsNowPlaying] = useState<boolean>(false);

  const updateCue = (cue: Cue) => setCurrentCue({ ...cue });
  const updateIsRepeat = (boolean: boolean) => setIsRepeat(boolean);
  const updateIsNowPlaying = (boolean: boolean) => setIsNowPlaying(boolean);

  const { nowAudioRef, tracks, add, reset, inputProps } = useMusicLibrary({
    isNowPlaying,
    updateCue,
    updateIsNowPlaying,
  });

  const nowTrack = tracks[currentCue.now] ?? null;

  useEffect(() => {
    nowAudioRef.current.loop = isRepeat;
  }, [isRepeat]);

  useEffect(() => {
    if (isNowPlaying) {
      forward(currentCue.now);
    }
  }, [currentCue]);

  useEffect(() => {
    const audio = nowAudioRef.current;

    const handleEnded = () => {
      if (currentCue.next > tracks.length - 1) {
        stop();
        return;
      }

      setCurrentCue({ now: currentCue.next, next: currentCue.next + 1 });
    };

    audio.addEventListener('ended', handleEnded);
    return () => audio.removeEventListener('ended', handleEnded);
  }, [currentCue, tracks.length]); // 재생 중에 곡이 추가되면 마지막 곡 판정도 새 길이로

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

  const play = useCallback((cardIndex: number) => {
    setIsNowPlaying(true);
    setCurrentCue({ now: cardIndex, next: cardIndex + 1 });
  }, []);

  const stop = useCallback(() => {
    nowAudioRef.current.pause();
    nowAudioRef.current.removeAttribute('src');
    nowAudioRef.current.load();
    setIsNowPlaying(false);
    setCurrentCue({ now: -1, next: -1 });
  }, [nowAudioRef]);

  return (
    <PlayerContext
      value={{
        currentCue,
        isRepeat,
        isNowPlaying,
        tracks,
        nowTrack,
        updateIsNowPlaying,
        updateIsRepeat,
        togglePlayback,
        updateCue,
        play,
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
