import { Link, useLocation, NavLink } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';
import './Navigation.css';

export function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          COMMON LEDGER
        </Link>
        <div className="navbar-links">
          <NavLink to="/" className={({ isActive }) => isActive ? "navbar-link active" : "navbar-link"}>
            Home
          </NavLink>
          <NavLink to="/expenses" className={({ isActive }) => isActive ? "navbar-link active" : "navbar-link"}>
            Expenses
          </NavLink>
          <NavLink to="/bank-transactions" className={({ isActive }) => isActive ? "navbar-link active" : "navbar-link"}>
            Bank Transactions
          </NavLink>
          <NavLink to="/reconciliation" className={({ isActive }) => isActive ? "navbar-link active" : "navbar-link"}>
            Reconciliation
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (location.pathname === '/') return null;

  return (
    <div className="breadcrumbs-container">
      <div className="breadcrumb-item">
        <Link to="/" className="breadcrumb-link">
          <Home size={14} style={{ marginRight: '4px' }} />
          Home
        </Link>
      </div>
      
      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        
        // Custom formatting for specific segments
        const label = value.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
        const displayLabel = !isNaN(Number(value)) ? `Expense Details (#${value})` : label;

        return (
          <div key={to} className="breadcrumb-item">
            <span className="breadcrumb-separator">
              <ChevronRight size={14} />
            </span>
            {last ? (
              <span className="breadcrumb-current">{displayLabel}</span>
            ) : (
              <Link to={to} className="breadcrumb-link">
                {displayLabel}
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}
