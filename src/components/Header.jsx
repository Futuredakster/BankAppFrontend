import React from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <span className="header-logo">🏦 BankApp</span>
      <nav className="header-nav">
        <NavLink to="/customers" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Customers
        </NavLink>
        <NavLink to="/accounts" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Accounts
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
