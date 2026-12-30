import type { ICommonTagsResult } from 'music-metadata';
import { css } from '@styled-system/css';
import AlbumCover from '@/components/composites/AudioCard/AlbumCover';
import Flex from '@/components/parts/Flex';
import Stack from '@/components/parts/Stack';
import Text from '@/components/parts/Text';

type Props = {
  metadata: ICommonTagsResult;
  coverUrl: string | null;
};

type Row = {
  label: string;
  value: string | undefined;
};

const join = (values: (string | number | undefined)[] | undefined) =>
  values?.filter((value) => value !== undefined && value !== '').join(', ') || undefined;

const formatNoOf = ({ no, of }: { no: number | null; of: number | null }) => {
  if (!no) return undefined;
  return of ? `${no} / ${of}` : String(no);
};

const formatBpm = (bpm: number | undefined) =>
  bpm ? String(Math.round(bpm * 10) / 10) : undefined;

const AudioInfo = ({ metadata, coverUrl }: Props) => {
  const title = metadata.title?.trim() || 'Untitled';
  const artist = metadata.artist?.trim() || 'Unknown Artist';

  const highlights: Row[] = [
    { label: 'BPM', value: formatBpm(metadata.bpm) },
    { label: 'Key', value: metadata.key },
    { label: 'Genre', value: join(metadata.genre) },
  ];

  const sections: { heading: string; rows: Row[] }[] = [
    {
      heading: 'Release',
      rows: [
        { label: 'Album', value: metadata.album },
        { label: 'Album Artist', value: metadata.albumartist },
        { label: 'Track', value: formatNoOf(metadata.track) },
        { label: 'Disc', value: formatNoOf(metadata.disk) },
        { label: 'Released', value: metadata.date ?? metadata.year?.toString() },
        { label: 'Label', value: join(metadata.label) },
        { label: 'Catalog No.', value: join(metadata.catalognumber) },
      ],
    },
    {
      heading: 'Credits',
      rows: [
        { label: 'Remixer', value: join(metadata.remixer) },
        { label: 'Composer', value: join(metadata.composer) },
        { label: 'Lyricist', value: join(metadata.lyricist) },
        { label: 'Producer', value: join(metadata.producer) },
        { label: 'Publisher', value: join(metadata.publisher) },
      ],
    },
    {
      heading: 'Notes',
      rows: [
        { label: 'Comment', value: join(metadata.comment?.map((comment) => comment.text)) },
        { label: 'ISRC', value: join(metadata.isrc) },
        { label: 'Copyright', value: metadata.copyright },
        { label: 'Encoded By', value: metadata.encodedby },
      ],
    },
  ];

  const filledHighlights = highlights.filter(({ value }) => value);
  const filledSections = sections
    .map(({ heading, rows }) => ({ heading, rows: rows.filter(({ value }) => value) }))
    .filter(({ rows }) => rows.length > 0);

  return (
    <article className={styles.root}>
      <div className={styles.cover}>
        <AlbumCover src={coverUrl} alt={`${title} album cover`} />
      </div>

      <Stack gap='xl'>
        <Stack as='header' gap='sm'>
          <h1 className={styles.title}>{title}</h1>
          <Text size='xl' css={styles.artist}>
            {artist}
          </Text>
        </Stack>

        {filledHighlights.length > 0 && (
          <Flex as='ul' gap='sm' wrap>
            {filledHighlights.map(({ label, value }) => (
              <li key={label} className={styles.chip}>
                <Text type='label' size='xs'>
                  {label}
                </Text>
                <Text bold>{value}</Text>
              </li>
            ))}
          </Flex>
        )}

        {filledSections.map(({ heading, rows }) => (
          <section key={heading}>
            <h2 className={styles.heading}>{heading}</h2>
            <dl className={styles.list}>
              {rows.map(({ label, value }) => (
                <div key={label} className={styles.row}>
                  <dt>
                    <Text type='label' size='sm'>
                      {label}
                    </Text>
                  </dt>
                  <dd className={styles.value}>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </Stack>
    </article>
  );
};

const styles = {
  root: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 3fr)',
    gap: 'gap.xl',
    alignItems: 'start',
    paddingBlock: 'inset.md',
    fontFamily: 'default',
    lgDown: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  }),
  cover: css({
    position: 'sticky',
    top: '0',
    boxShadow: 'card',
    lgDown: {
      position: 'static',
      maxWidth: '360px',
    },
  }),
  title: css({
    fontSize: '4xl',
    fontWeight: 'bold',
    lineHeight: 'tight',
    wordBreak: 'break-word',
  }),
  artist: css.raw({
    color: 'app.label',
  }),
  chip: css({
    display: 'flex',
    alignItems: 'baseline',
    gap: 'gap.sm',
    paddingInline: 'inset.sm',
    paddingBlock: 'gap.xs',
    borderRadius: 'circle',
    border: '1px solid',
    borderColor: 'app.primary/40',
  }),
  heading: css({
    marginBottom: 'gap.sm',
    fontSize: 'sm',
    fontWeight: 'bold',
    letterSpacing: 'wider',
    textTransform: 'uppercase',
    color: 'app.primary',
  }),
  list: css({
    display: 'grid',
  }),
  row: css({
    display: 'grid',
    gridTemplateColumns: '120px minmax(0, 1fr)',
    gap: 'gap.lg',
    alignItems: 'baseline',
    paddingBlock: 'gap.sm',
    borderBottom: '1px solid',
    borderColor: 'app.label/15',
  }),
  value: css({
    wordBreak: 'break-word',
    whiteSpace: 'pre-line',
  }),
};

export default AudioInfo;
