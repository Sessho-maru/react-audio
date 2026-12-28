import { startTransition, useRef, useState, type ChangeEvent } from 'react';
import type { Track } from '@/contexts/Player/context';
import { cancelParsing, parseFilesInWorker } from '@/workers/metadataParser';

type Props = {
  isNowPlaying: boolean;
  updateNowIndex: (index: number) => void;
  updateIsNowPlaying: (boolean: boolean) => void;
};

export const useMusicLibrary = ({ isNowPlaying, updateNowIndex, updateIsNowPlaying }: Props) => {
  const [tracks, setTracks] = useState<Track[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);
  const nowAudioRef = useRef<HTMLAudioElement>(new Audio());
  const coverUrlsRef = useRef<string[]>([]);

  const onReset = () => {
    if (isNowPlaying) {
      nowAudioRef.current.pause();
    }

    cancelParsing();

    coverUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    coverUrlsRef.current = [];
    nowAudioRef.current.src = '';

    setTracks([]);
    updateIsNowPlaying(false);
    updateNowIndex(-1);
  };

  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const arr = Array.from(event.currentTarget.files ?? []);

    if (arr.length === 0) {
      return;
    }

    event.currentTarget.value = '';

    // TODO(bench): 테스트용으로 같은 파일 목록을 10배로 추가. 측정 끝나면 되돌릴 것
    const files = Array.from({ length: 10 }, () => arr).flat();

    try {
      await parseFilesInWorker(files, (startIndex, parsedList) => {
        const added = parsedList.flatMap((parsed, i): Track[] => {
          const file = files[startIndex + i];

          if (!parsed) {
            console.warn(`Parsing Failed: ${file.name}`);
            return [];
          }

          const coverUrl = parsed.thumbnail ? URL.createObjectURL(parsed.thumbnail) : null;

          if (coverUrl) {
            coverUrlsRef.current.push(coverUrl);
          }

          return [{ id: crypto.randomUUID(), file, metadata: parsed.metadata, coverUrl }];
        });

        startTransition(() => {
          setTracks((prev) => [...prev, ...added]);
        });
      });
    } catch (error) {
      console.error(error);
    }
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
