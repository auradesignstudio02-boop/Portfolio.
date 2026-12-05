import { useEffect, useState } from 'react';
import { SettingsProvider, useSettings, pageFromHash } from './lib/store';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';

function Site() {
  const [page, setPage] = useState(pageFromHash());

  useEffect(() => {
    const onHash = () => {
      setPage(pageFromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <div className="site">
      {page === 'admin' ? <AdminGate /> : (
        <>
          <Header page={page} />
          {page === 'shop' && <Shop />}
          {page === 'about' && <About />}
          {page === 'contact' && <Contact />}
          {page === 'home' && <Home />}
          <Footer />
        </>
      )}
    </div>
  );
}

function AdminGate() {
  const { isAdmin } = useSettings();
  return isAdmin ? <AdminDashboard /> : <AdminLogin />;
}

export default function App() {
  return (
    <SettingsProvider>
      <Site />
    </SettingsProvider>
  );
}
