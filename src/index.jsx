import { createRoot } from 'react-dom/client';
import { io } from 'socket.io-client';
import init from './init.jsx';
import { initMonitoring } from './monitoring.js';
import * as Sentry from '@sentry/react';

initMonitoring();
if (import.meta.env.VITE_SENTRY_DSN && new URLSearchParams(window.location.search).has('monitoring-test')) {
  Sentry.captureException(new Error('Hexlet Chat monitoring verification'));
}
const socket = io();
const app = await init(socket);
createRoot(document.getElementById('root')).render(app);
