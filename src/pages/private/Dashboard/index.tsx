import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../auth/AuthContext';

function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Bem-vindo, {user?.nome}</p>
      <button onClick={handleLogout}>Sair</button>
    </div>
  );
}

export default DashboardPage;
