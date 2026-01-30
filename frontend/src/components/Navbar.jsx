import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { admin, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{ padding: '10px', backgroundColor: '#ffcc00' }}>
      <Link to="/" style={{ marginRight: '15px' }}>Home</Link>

      {!admin && (
        <Link to="/login">Login</Link>
      )}

      {admin && admin.role === 'admin' && (
        <>
          <Link to="/admin/dashboard" style={{ marginLeft: '15px' }}>
            Dashboard Admin
          </Link>
          <button onClick={handleLogout} style={{ marginLeft: '15px' }}>
            Logout
          </button>
        </>
      )}

      {admin && admin.role === 'avocat' && (
        <>
          <Link to="/avocat/dashboard" style={{ marginLeft: '15px' }}>
            Dashboard Avocat
          </Link>
          <button onClick={handleLogout} style={{ marginLeft: '15px' }}>
            Logout
          </button>
        </>
      )}
    </nav>
  );
};

export default Navbar;
