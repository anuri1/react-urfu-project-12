import { MantineProvider } from '@mantine/core';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { I18nextProvider } from 'react-i18next';
import { createI18n } from './i18n.js';
import { createStores } from './store/createStores.js';
import { StoreProvider } from './store/context.jsx';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import { Notifications } from '@mantine/notifications';
import App from './App.jsx';

export default async function init(socket) {
  const stores = createStores();
  const i18n = await createI18n();
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return (
    <MantineProvider>
      <Notifications />
      <I18nextProvider i18n={i18n}>
        <StoreProvider stores={stores}>
        <QueryClientProvider client={client}>
          <BrowserRouter>
            <App socket={socket} />
          </BrowserRouter>
        </QueryClientProvider>
        </StoreProvider>
      </I18nextProvider>
    </MantineProvider>
  );
}
