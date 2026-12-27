import { useRef, useState, type ChangeEvent } from 'react';
import { parseBlob } from 'music-metadata';
import type { Cue, Track } from '@/contexts/Player/context';

type Props = {
  isNowPlaying: boolean;
  updateCue: (cue: Cue) => void;
  updateIsNowPlaying: (boolean: boolean) => void;
};

export const useMusicLibrary = ({ isNowPlaying, updateCue, updateIsNowPlaying }: Props) => {
  const [tracks, setTracks] = useState<Track[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);
  const nowAudioRef = useRef<HTMLAudioElement>(new Audio());
  const generationRef = useRef(0);

  const onReset = () => {
    if (isNowPlaying) {
      nowAudioRef.current.pause();
    }

    generationRef.current++;
    nowAudioRef.current.src = '';

    setTracks([]);
    updateIsNowPlaying(false);
    updateCue({ now: -1, next: -1 });
  };

  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const arr = Array.from(event.currentTarget.files ?? []);

    if (arr.length === 0) {
      return;
    }

    event.currentTarget.value = '';

    // TODO(bench): 테스트용으로 같은 파일 목록을 10배로 추가. 측정 끝나면 되돌릴 것
    const files = Array.from({ length: 10 }, () => arr).flat();

    const generation = generationRef.current;
    const added = await Promise.all(
      files.map(async (file): Promise<Track> => ({
        id: crypto.randomUUID(),
        file,
        metadata: await parseBlob(file),
      })),
    );

    if (generation !== generationRef.current) {
      return;
    }

    setTracks((prev) => [...prev, ...added]);
  };

  return {
    nowAudioRef,
    tracks,
    add: () => inputRef.current?.click(),
    reset: onReset,
    inputProps: {
      ref: inputRef,
      type: 'file' as const,
      accept: 'audio/*',
      multiple: true,
      hidden: true,
      onChange: handleChange,
    },
  };
};
