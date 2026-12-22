import { useEffect, useState, type ReactNode } from 'react';
import { PlayerContext, type Cue } from './context';
import { useMusicLibrary } from '@/hooks/useMusicLibrary';
import { parseBlob } from 'music-metadata';

export const PlayerProvider = ({ children }: { children: ReactNode }) => {
  const [currentCue, setCurrentCue] = useState<Cue>({ now: -1, next: -1 });
  const [isRepeat, setIsRepeat] = useState<boolean>(false);
  const [isNowPlaying, setIsNowPlaying] = useState<boolean>(false);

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
    if (isNowPlaying) {
      forward(currentCue.now);
    }
  }, [currentCue]);

  useEffect(() => {
    nowAudioRef.current.loop = isRepeat;
  }, [isRepeat]);

  useEffect(() => {
    const audio = nowAudioRef.current;

    const handleEnded = () => {
      if (currentCue.next > filesRef.current.length - 1) {
        stop();
        return;
      }

      setCurrentCue({ now: currentCue.next, next: currentCue.next + 1 });
    };

    audio.addEventListener('ended', handleEnded);
    return () => audio.removeEventListener('ended', handleEnded);
  }, [currentCue]);

  const forward = async (now: number) => {
    nowAudioRef.current.src = URL.createObjectURL(filesRef.current[now]);
    nowAudioRef.current.play();
    updateNowMetadata(await parseBlob(filesRef.current[now]));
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

  const stop = () => {
    nowAudioRef.current.pause();
    nowAudioRef.current.removeAttribute('src');
    nowAudioRef.current.load();
    
    setIsNowPlaying(false);
    updateCue({ now: -1, next: -1 }); 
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
