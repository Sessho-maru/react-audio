import type { Ref } from 'react';
import { css } from '@styled-system/css';
import Flex from '@/components/parts/Flex';
import Stack from '@/components/parts/Stack';
import Text from '@/components/parts/Text';
import type { SearchField } from '@/hooks/useTrackSearch';

const FIELD_OPTIONS: { field: SearchField; label: string }[] = [
  { field: 'title', label: 'Title' },
  { field: 'artist', label: 'Artist' },
  { field: 'remixArtist', label: 'Remix Artist' },
  { field: 'featuredArtist', label: 'Feat. Artist' },
  { field: 'album', label: 'Album' },
];

type Props = {
  keyword: string;
  fields: SearchField[];
  onKeywordChange: (keyword: string) => void;
  onFieldsChange: (fields: SearchField[]) => void;
  inputRef?: Ref<HTMLInputElement>;
};

const Search = ({ keyword, fields, onKeywordChange, onFieldsChange, inputRef }: Props) => {
  const toggleField = (field: SearchField) => {
    onFieldsChange(fields.includes(field) ? fields.filter((f) => f !== field) : [...fields, field]);
  };

  return (
    <Stack gap='xs' role='search'>
      <Flex as='ul' gap='lg'>
        {FIELD_OPTIONS.map(({ field, label }) => {
          const checked = fields.includes(field);
          const isLastChecked = checked && fields.length === 1;

          return (
            <li key={field}>
              <label className={styles.option}>
                <Flex gap={'xs'}>
                  <input
                    type='checkbox'
                    className={styles.checkbox}
                    checked={checked}
                    disabled={isLastChecked}
                    onChange={() => toggleField(field)}
                  />
                  <Text type='label' size='sm'>
                    {label}
                  </Text>
                </Flex>
              </label>
            </li>
          );
        })}
      </Flex>
      <input
        ref={inputRef}
        type='search'
        className={styles.input}
        placeholder='Search keyword here'
        aria-label='search keyword'
        value={keyword}
        onChange={(event) => onKeywordChange(event.currentTarget.value)}
      />
    </Stack>
  );
};

const styles = {
  option: css({
    cursor: 'pointer',
    '&:has(input:disabled)': {
      cursor: 'default',
    },
  }),
  checkbox: css({
    accentColor: 'app.primary',
    cursor: 'inherit',
  }),
  input: css({
    width: 'full',
    paddingBlock: 'gap.xs',
    fontFamily: 'default',
    fontSize: 'xl',
    outline: 'none',
    _placeholder: {
      color: 'app.label',
      opacity: 0.6,
    },
  }),
};

export default Search;
