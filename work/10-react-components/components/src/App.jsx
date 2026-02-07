import { useState } from 'react';
import './App.css';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ModalDialog from './components/ModalDialog.jsx';
import Button from './components/Button.jsx';

import TextPage from './pages/TextPage.jsx';
import CardsPage from './pages/CardsPage.jsx';
import PanelsPage from './pages/PanelsPage.jsx';

function App() {
  const [currentPage, setCurrentPage] = useState('text'); // 'text' | 'cards' | 'panels'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalSubmittedMessage, setModalSubmittedMessage] = useState('');

  // Shown under header when the form in the modal is submitted
  const handleModalSubmit = () => {
    setModalSubmittedMessage('Thanks for joining the newsletter! Your click was recorded.');
    setIsModalOpen(false);
  };

  const handleModalOpen = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleNavigate = (pageName) => {
    setCurrentPage(pageName);
  };

  const renderPage = () => {
    if (currentPage === 'text') {
      return <TextPage />;
    }
    if (currentPage === 'cards') {
      return <CardsPage onNavigate={handleNavigate} />;
    }
    if (currentPage === 'panels') {
      return <PanelsPage />;
    }
    return null;
  };

  return (
    <div className="app-shell">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      <main className="main-content" aria-live="polite">
        {modalSubmittedMessage && (
          <p className="status-message" role="status">
            {modalSubmittedMessage}
          </p>
        )}

        <section className="top-actions">
          <p className="app-description">
            This single-page app demonstrates simple navigation, reusable buttons, and a modal dialog
            built with React and the {'<dialog>'} element.
          </p>
          <Button
            type="button"
            visual="button"
            onClick={handleModalOpen}
          >
            Open Newsletter Modal
          </Button>
        </section>

        {renderPage()}
      </main>

      <Footer />

      <ModalDialog
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleModalSubmit}
      />
    </div>
  );
}

export default App;
