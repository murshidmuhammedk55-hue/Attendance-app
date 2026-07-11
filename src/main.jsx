import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';import TimetablePrototype from './TimetablePrototype.jsx';
import App from './AppPrototype.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
