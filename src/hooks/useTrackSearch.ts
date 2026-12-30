import { useMemo } from 'react';
import type { Track } from '@/contexts/Player/context';

export type SearchField = 'title' | 'artist' | 'remixArtist' | 'album';

export type SearchResult = {
  track: Track;
  index: number;
};

type SearchEntry = Record<SearchField, string>;

// "Title (Someone Remix)", "Title [Someone Edit]"
const REMIX_PATTERN = /[([]([^()[\]]+?)\s+(?:remix|re-?edit|edit|rework|bootleg)\s*[)\]]/gi;

const VERSION_WORDS = new Set([
  'radio',
  'club',
  'extended',
  'original',
  'single',
  'short',
  'album',
  'vocal',
  'dub',
  'instrumental',
]);

const entryCache = new WeakMap<Track, SearchEntry>();

const normalize = (text: string) => text.normalize('NFKC').toLowerCase();

export const extractRemixArtists = (title: string) =>
  Array.from(title.matchAll(REMIX_PATTERN), (match) => match[1].trim()).filter(
    (name) => !VERSION_WORDS.has(name.toLowerCase()),
  );

const toSearchEntry = (track: Track): SearchEntry => {
  const cached = entryCache.get(track);
  if (cached) return cached;

  const { title = '', artist = '', album = '', remixer = [] } = track.metadata.common;

  const entry: SearchEntry = {
    title: normalize(title),
    artist: normalize(artist),
    remixArtist: normalize([...remixer, ...extractRemixArtists(title)].join('\n')),
    album: normalize(album),
  };

  entryCache.set(track, entry);
  return entry;
};

export const useTrackSearch = (tracks: Track[], keyword: string, fields: SearchField[]) =>
  useMemo<SearchResult[]>(() => {
    const results = tracks.map((track, index) => ({ track, index }));
    const tokens = normalize(keyword).split(/\s+/).filter(Boolean);

    if (tokens.length === 0) return results;

    return results.filter(({ track }) => {
      const entry = toSearchEntry(track);
      return tokens.every((token) => fields.some((field) => entry[field].includes(token)));
    });
  }, [tracks, keyword, fields]);
