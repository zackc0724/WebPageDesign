import Button from './Button.jsx';

function Header({ currentPage, onNavigate }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="site-logo" aria-label="React components demo logo">
          RC
        </div>
        <div className="header-text">
          <h1 className="site-title">React Components Demo</h1>
          <p className="site-subtitle">Single Page Application with shared layout</p>
        </div>
        <nav className="main-nav" aria-label="Primary navigation">
          <Button
            type="button"
            visual="link"
            onClick={() => onNavigate('text')}
            aria-current={currentPage === 'text' ? 'page' : undefined}
          >
            Story
          </Button>
          <Button
            type="button"
            visual="link"
            onClick={() => onNavigate('cards')}
            aria-current={currentPage === 'cards' ? 'page' : undefined}
          >
            Cards
          </Button>
          <Button
            type="button"
            visual="link"
            onClick={() => onNavigate('panels')}
            aria-current={currentPage === 'panels' ? 'page' : undefined}
          >
            Panels
          </Button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
