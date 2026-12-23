import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { blockMediaSaving } from './utils/blockMediaSaving.ts';

blockMediaSaving();
createRoot(document.getElementById('root')!).render(<App />);
