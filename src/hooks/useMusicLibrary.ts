import { useRef, useState, type ChangeEvent } from 'react';
import { parseBlob, type IAudioMetadata } from 'music-metadata';
import type { Cue } from '@/contexts/Player/context';

type Props = {
  currentCue: Cue;
  isNowPlaying: boolean;
  updateCue: (cue: Cue) => void;
  updateIsNowPlaying: (boolean: boolean) => void;
};

export const useMusicLibrary = ({ currentCue, isNowPlaying, updateCue, updateIsNowPlaying }: Props) => {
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
    nowAudioRef.current.src = '';
    nowMetadataRef.current = null;

    setMetadataList([]);
    updateIsNowPlaying(false);
    updateCue({ now: -1, next: -1 });
  };

  const prepareInitial = async () => {
    nowMetadataRef.current = await parseBlob(filesRef.current[0]);
    nowAudioRef.current.src = URL.createObjectURL(filesRef.current[0]);
    setMetadataList([nowMetadataRef.current]);
  };

  const updateList = async () => {
    const parsedList = await Promise.all(
      filesRef.current.slice(metadataList.length).map(async (file) => await parseBlob(file))
    );
    
    setMetadataList([...metadataList, ...parsedList]);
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
    if (nowMetadataRef.current === null) {
      await prepareInitial();
    }

    await updateList();
  };

  return {
    filesRef,
    nowAudioRef,
    nowMetadataRef,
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
