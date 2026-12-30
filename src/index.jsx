import { createRoot } from 'react-dom/client';
import { io } from 'socket.io-client';
import init from './init.jsx';
import { initMonitoring } from './monitoring.js';

initMonitoring();
const socket = io();
const app = await init(socket);
createRoot(document.getElementById('root')).render(app);
