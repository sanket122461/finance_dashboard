import { RouterProvider } from 'react-router';
import { FinanceProvider } from './context/FinanceContext';
import { router } from './routes';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <FinanceProvider>
      <RouterProvider router={router} />
      <Toaster />
    </FinanceProvider>
  );
}
