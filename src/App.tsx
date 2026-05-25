import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppProvider, useAppContext } from './context/AppContext';
import { TexturaProvider } from './3d/GerenciadorDeTexturas';
import LandingPage from './components/LandingPage';
import DashboardView from './components/DashboardView';
import ThreeDEditor from './components/ThreeDEditor';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function MainRouter() {
  const { view } = useAppContext();

  switch (view) {
    case 'dashboard':
      return <DashboardView />;
    case 'editor':
      return <ThreeDEditor />;
    case 'landing':
    default:
      return <LandingPage />;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <TexturaProvider>
          <MainRouter />
        </TexturaProvider>
      </AppProvider>
    </QueryClientProvider>
  );
}
