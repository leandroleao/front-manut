import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/Header';

function PublicLayout() {
  const { pathname } = useLocation();
  const isLoginPage = pathname === '/login';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-void)' }}>
      {!isLoginPage && <Header />}
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
    </div>
  );
}

export default PublicLayout;
