import { useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { ServicePage } from './pages/ServicePage';

export type Route = 'home' | 'service';

export function App() {
  const [route, setRoute] = useState<Route>('home');
  return (
    <div className="app-shell">
      <Header onNavigate={setRoute} />
      {route === 'home' ? <HomePage onNavigate={setRoute} /> : <ServicePage />}
    </div>
  );
}
