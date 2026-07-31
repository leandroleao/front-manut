import { Outlet } from 'react-router-dom';
import Header from '../components/Header';

function PrivateLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-void)' }}>
      <Header />
      <main style={{ flex: 1, padding: 'var(--space-8) var(--space-6)', color: 'var(--text-primary)' }}>
        <Outlet />
      </main>
    </div>
  );
}

export default PrivateLayout;
