import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from 'pirates-ui-kit';
import { themeValues } from './theme';
import App from './App';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider themeValues={themeValues}>
      <App />
    </ThemeProvider>
  </StrictMode>
);
