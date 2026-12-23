import useTheme from '@/features/theme/hooks/useTheme';

function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <select
      aria-label="Select appearance"
      value={theme}
      onChange={(event) => setTheme(event.target.value as 'light' | 'dark' | 'system')}
    >
      <option value="light">Light</option>
      <option value="dark">Dark</option>
      <option value="system">System</option>
    </select>
  );
}

export default ThemeToggle;