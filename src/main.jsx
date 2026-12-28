import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/jost/latin-400.css';
import '@fontsource/jost/latin-500.css';
import '@fontsource/great-vibes/latin-400.css';
import App from './App.jsx';
import './styles.css';
import './theme.css';

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
