import Switch from '@/components/parts/Switch';
import Flex from '@/components/parts/Flex';
import SunIcon from '@/components/parts/Icons/SunIcon';
import MoonIcon from '@/components/parts/Icons/MoonIcon';
import { useDarkTheme } from '@/hooks/useDarkTheme';
import { css } from '@styled-system/css';

const ThemeToggle = () => {
  const { isDark, toggleDarkTheme } = useDarkTheme();
  const Icon = isDark ? MoonIcon : SunIcon;

  return (
    <Flex align='center' gap='xl'>
      <Icon className={styles.icon} viewBox='0 0 24 24' aria-hidden='true' />
      <Switch checked={isDark} onCheckedChange={toggleDarkTheme} aria-label='Dark theme' />
    </Flex>
  );
};

const styles = {
  icon: css({
    width: '20px',
    height: '20px',
    fill: 'app.label',
  }),
};

export default ThemeToggle;
