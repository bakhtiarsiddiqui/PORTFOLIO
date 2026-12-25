import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './nazarick/App';

createRoot(document.getElementById('root')!).render(<BrowserRouter><App /></BrowserRouter>);
