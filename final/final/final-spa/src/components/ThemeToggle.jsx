function ThemeToggle({ theme, setTheme }) {
  const isDark = theme === 'dark';

  const handleClick = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleClick}
      aria-pressed={isDark}
    >
      {isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    </button>
  );
}

export default ThemeToggle;
