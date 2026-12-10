import ReactDOM from 'react-dom/client';
import App from './App';
import '@fontsource-variable/inter';
import '@fontsource-variable/noto-sans';
import './index.css';

import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './components/theme-provider';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

console.log('Built by Aman · https://amanchand.com.np');

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <App />
      </ThemeProvider>
    </QueryClientProvider>
  </BrowserRouter>
);
