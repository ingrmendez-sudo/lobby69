import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

window.Pusher = Pusher;

const host = import.meta.env.VITE_REVERB_HOST;
const esLocal = !host || host === 'localhost' || host === '127.0.0.1';
const paginaLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);

// Stub inerte: permite llamar channel()/private()->listen() sin romper la app
const cadena = new Proxy({}, { get: () => (() => cadena) });
const echoStub = {
  channel: () => cadena,
  private: () => cadena,
  presence: () => cadena,
  join: () => cadena,
  leave: () => {},
  disconnect: () => {},
  connect: () => {},
  socketId: () => null,
  getSocket: () => null,
};

if (host && !(esLocal && !paginaLocal)) {
  window.Echo = new Echo({
    broadcaster: 'reverb',
    key: import.meta.env.VITE_REVERB_APP_KEY,
    wsHost: host,
    wsPort: import.meta.env.VITE_REVERB_PORT ?? 8080,
    wssPort: import.meta.env.VITE_REVERB_PORT ?? 443,
    forceTLS: (import.meta.env.VITE_REVERB_SCHEME ?? 'https') === 'https',
    enabledTransports: ['ws', 'wss'],
    disableStats: true,
  });
} else {
  console.warn('[LOBBY69] Echo desactivado: VITE_REVERB_HOST apunta a localhost en un sitio público.');
  window.Echo = echoStub;
}
