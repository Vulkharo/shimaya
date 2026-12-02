import { ReservasProvider } from './context/ReservasContext';
import AppRouter from './router/router';

export default function App() {
  return (
    <ReservasProvider>
      <AppRouter />
    </ReservasProvider>
  );
}