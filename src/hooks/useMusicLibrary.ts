import { useRef, type ChangeEvent } from 'react';
import { parseBlob, type IAudioMetadata } from 'music-metadata';
import type { Cue } from '@/contexts/AudioCue/context';

type LibraryMode = 'add' | 'new';

type Props = {
  currentCue: Cue;
  updateCue: (cue: Cue) => void;
};

export const useMusicLibrary = ({ currentCue, updateCue }: Props) => {
  const filesRef = useRef<File[]>([]);
  const nowAudioRef = useRef<HTMLAudioElement>(new Audio());
  const nowMetadataRef = useRef<IAudioMetadata | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const modeRef = useRef<LibraryMode>('add');

  const isEmptyAudio = () => filesRef.current.length === 0;

  const openFileDialog = (mode: LibraryMode) => {
    modeRef.current = mode;
    inputRef.current?.click();
  };

  const updateFiles = (files: File[], mode: LibraryMode = 'add') => {
    if (files.length === 0) {
      return;
    }

    filesRef.current = mode === 'new' ? files : [...filesRef.current, ...files];
  };

  const prepareNow = async () => {
    nowMetadataRef.current = await parseBlob(filesRef.current[currentCue.now]);

    const now = modeRef.current === 'new' ? 0 : currentCue.now;
    const next = Math.min(now + 1, filesRef.current.length - 1);

    nowAudioRef.current.src = URL.createObjectURL(filesRef.current[now]);
    updateCue({ now, next });
  };

  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    await processFiles(Array.from(event.currentTarget.files ?? []));
    event.currentTarget.value = '';
  };

  const processFiles = async (files: File[]) => {
    updateFiles(files);
    await prepareNow();
  };

  return {
    filesRef,
    nowAudioRef,
    nowMetadataRef,
    isEmptyAudio,
    openAdd: () => openFileDialog('add'),
    openNew: () => openFileDialog('new'),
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
