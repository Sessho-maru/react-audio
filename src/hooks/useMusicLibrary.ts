import { useRef, useState, type ChangeEvent } from 'react';
import { parseBlob, type IAudioMetadata } from 'music-metadata';
import type { Cue } from '@/contexts/Player/context';

type Props = {
  currentCue: Cue;
  updateCue: (cue: Cue) => void;
  isNowPlaying: boolean;
};

export const useMusicLibrary = ({ currentCue, updateCue, isNowPlaying }: Props) => {
  const [metadataList, setMetadataList] = useState<IAudioMetadata[]>([]);

  const filesRef = useRef<File[]>([]);
  const nowAudioRef = useRef<HTMLAudioElement>(new Audio());
  const nowMetadataRef = useRef<IAudioMetadata | null>(null);
  
  const inputRef = useRef<HTMLInputElement>(null);

  const onReset = () => {
    if (isNowPlaying) {
      nowAudioRef.current.pause();
    }

    filesRef.current = [];
    nowAudioRef.current = new Audio();
    nowMetadataRef.current = null;

    setMetadataList([]);
  };

  const prepareNow = async () => {
    const { now } = currentCue;

    nowMetadataRef.current = await parseBlob(filesRef.current[now]);

    const next = Math.min(now + 1, filesRef.current.length - 1);

    nowAudioRef.current.src = URL.createObjectURL(filesRef.current[now]);
    updateCue({ now, next });
  };

  const prepareList = async () => {
    const parsedList = await Promise.all(
      filesRef.current.slice(1).map(async (file) => await parseBlob(file))
    );
    
    setMetadataList([nowMetadataRef.current!, ...parsedList]);
  }

  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const arr = Array.from(event.currentTarget.files ?? []);

    if (arr.length === 0) {
      return;
    }

    filesRef.current = [...filesRef.current, ...arr];
    
    await processFiles();
    event.currentTarget.value = '';
  };

  const processFiles = async () => {
    await prepareNow();
    await prepareList();
  };

  return {
    filesRef,
    nowAudioRef,
    nowMetadata: nowMetadataRef.current,
    metadataList,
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
