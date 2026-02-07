import { useState } from 'react';

function Nav({ currentPage, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = (page) => {
    onNavigate(page);
    setIsOpen(false);
  };

  return (
    <nav className="nav" aria-label="Main navigation">
      <button
        type="button"
        className="nav__toggle"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        Menu
      </button>

      <ul className={`nav__list ${isOpen ? 'nav__list--open' : ''}`}>
        <li className="nav__item">
          <a
	    href="#home"
            className={`nav__link ${currentPage === 'home' ? 'nav__link--active' : ''}`}
            onClick={(event) => {
	      event.preventDefault();
	      handleLinkClick('home');
	    }}
          >
            Home
          </a>
        </li>
        <li className="nav__item">
          <a
	    href="#games"
            className={`nav__link ${currentPage === 'games' ? 'nav__link--active' : ''}`}
            onClick={(event) => {
              event.preventDefault();
              handleLinkClick('games');
            }}
          >
            Games
          </a>
        </li>
        <li className="nav__item">
          <a
	    href="#suggest"
            className={`nav__link ${currentPage === 'suggest' ? 'nav__link--active' : ''}`}
            onClick={(event) => {
              event.preventDefault();
              handleLinkClick('suggest');
            }}
          >
            Suggest a Game
          </a>
        </li>
        <li className="nav__item">
          <a
            href="#profile"
            className={`nav__link ${currentPage === 'profile' ? 'nav__link--active' : ''}`}
            onClick={(event) => {
              event.preventDefault();
              handleLinkClick('profile');
            }}
          >
            Profile
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;

