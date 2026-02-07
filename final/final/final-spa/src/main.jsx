import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// ADD THESE LINES:
import './styles/base.css';
import './styles/layout.css';
import './styles/nav.css';
import './styles/cards.css';
import './styles/forms.css';
import './styles/pages.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
