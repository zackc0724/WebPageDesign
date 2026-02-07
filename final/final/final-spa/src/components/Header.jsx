import ThemeToggle from './ThemeToggle.jsx';

function Header({ theme, setTheme }) {
  return (
    <header className="header" aria-label="Site header">
      <div className="header__branding">
        <span className="header__logo" aria-hidden="true">🎮</span>
        <h1 className="header__title">Indie Game Hub</h1>
      </div>
      <ThemeToggle theme={theme} setTheme={setTheme} />
    </header>
  );
}

export default Header;

