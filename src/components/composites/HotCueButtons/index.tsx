import { css } from '@styled-system/css';
import Button from '@/components/parts/Button';
import Flex from '@/components/parts/Flex';
import Text from '@/components/parts/Text';

const HOT_CUE_COUNT = 5;

const HotCueButtons = () => (
  <Flex as='ul' gap={4}>
    {Array.from({ length: HOT_CUE_COUNT }).map((_, index) => (
      <li key={index}>
        <Button css={styles.button} priority='ghost' size='sm' type='amulet'>
          <Text css={styles.label}>{index + 1}</Text>
        </Button>
      </li>
    ))}
  </Flex>
);

const styles = {
  button: css.raw({
    paddingInline: '9px',
    _hover: {},
  }),
  label: css.raw({
    color: 'lightIndigo',
  }),
};

export default HotCueButtons;
