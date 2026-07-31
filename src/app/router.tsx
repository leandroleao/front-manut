import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import PrivateLayout from '../layouts/PrivateLayout';
import PrivateRoute from '../auth/PrivateRoute';
import HomePage from '../pages/public/Home';
import LoginPage from '../pages/public/Login';
import SobrePage from '../pages/public/Sobre';
import DashboardPage from '../pages/private/Dashboard';
import PerfilPage from '../pages/private/Perfil';
import ConfiguracoesPage from '../pages/private/Configuracoes';
import RelatoriosPage from '../pages/private/Relatorios';
import VisitaTecnicaPage from '../pages/private/VisitaTecnica';

const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { path: '', element: <HomePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'sobre', element: <SobrePage /> },
    ],
  },
  {
    path: '/',
    element: <PrivateRoute />,
    children: [
      {
        element: <PrivateLayout />,
        children: [
          { path: 'dashboard',     element: <DashboardPage /> },
          { path: 'perfil',        element: <PerfilPage /> },
          { path: 'configuracoes', element: <ConfiguracoesPage /> },
          { path: 'relatorios',     element: <RelatoriosPage /> },
          { path: 'visita-tecnica', element: <VisitaTecnicaPage /> },
        ],
      },
    ],
  },
]);

function AppRouter() {
  return <RouterProvider router={router} />;
}

export default AppRouter;
