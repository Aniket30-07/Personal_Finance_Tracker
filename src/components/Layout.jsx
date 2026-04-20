import { Outlet, NavLink } from 'react-router-dom';
import { MdDashboard, MdListAlt, MdAddCircle, MdPieChart, MdAccountBalanceWallet } from 'react-icons/md';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Layout = () => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <MdDashboard /> },
    { name: 'Transactions', path: '/transactions', icon: <MdListAlt /> },
    { name: 'New Transaction', path: '/transactions/new', icon: <MdAddCircle /> },
    { name: 'Budget', path: '/budget', icon: <MdAccountBalanceWallet /> },
    { name: 'Analytics', path: '/analytics', icon: <MdPieChart /> }
  ];

  return (
    <div className="layout-container">
      <nav className="sidebar">
        <h1 className="logo">FinTrack</h1>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink 
                to={item.path} 
                className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
              >
                {item.icon}
                <span>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      
      <main className="main-content">
        <header className="topbar">
          <h2>Personal Finance Analytics</h2>
        </header>
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>
      
      <ToastContainer position="bottom-right" theme="dark" />
    </div>
  );
};

export default Layout;
