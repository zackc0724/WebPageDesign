import { useState, useEffect, useRef } from 'react';
import Header from './components/Header.jsx';
import Nav from './components/Nav.jsx';
import SkipLink from './components/SkipLink.jsx';
import HomePage from './pages/HomePage.jsx';
import GamesPage from './pages/GamesPage.jsx';
import SuggestGamePage from './pages/SuggestGamePage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import ProfileModal from './components/ProfileModal.jsx';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [theme, setTheme] = useState('light');
  const [displayName, setDisplayName] = useState('Player One');
  const mainRef = useRef(null);

  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Update <title> based on page
  useEffect(() => {
    let title = 'Indie Game Hub';
    if (currentPage === 'games') title = 'Games • Indie Game Hub';
    if (currentPage === 'suggest') title = 'Suggest a Game • Indie Game Hub';
    if (currentPage === 'profile') title = 'Your Profile • Indie Game Hub';
    document.title = title;
  }, [currentPage]);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    if (mainRef.current) {
      mainRef.current.focus();
    }
  };

  let pageContent = null;
  if (currentPage === 'home') pageContent = <HomePage />;
  if (currentPage === 'games') pageContent = <GamesPage />;
  if (currentPage === 'suggest') pageContent = <SuggestGamePage />;
  if (currentPage === 'profile') {
    pageContent = (
      <ProfilePage
        displayName={displayName}
        onEditProfile={() => setIsProfileModalOpen(true)}
      />
    );
  }

  return (
    <div className={`app app--theme-${theme}`}>
      <SkipLink targetId="main-content" />

      <Header theme={theme} setTheme={setTheme} />
      <Nav currentPage={currentPage} onNavigate={handleNavigate} />

      <main
        id="main-content"
        className="main"
        tabIndex="-1"
        ref={mainRef}
      >
        {pageContent}
      </main>

      <footer className="footer">
        <p className="footer__text">
          © 2025 Indie Game Hub. Built for final project by Zihao Chen.
        </p>
      </footer>

      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        displayName={displayName}
        setDisplayName={setDisplayName}
      />
    </div>
  );
}

export default App;
