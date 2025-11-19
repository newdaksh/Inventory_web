import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { SHOP_LOGO } from '../constants';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', icon: 'dashboard', path: '/' },
    { name: 'Billing', icon: 'receipt_long', path: '/billing' },
    { name: 'Inventory', icon: 'inventory_2', path: '/inventory' },
    { name: 'Sales Reports', icon: 'analytics', path: '/reports' },
    { name: 'AI Assistant', icon: 'auto_awesome', path: '/ai-assistant' },
  ];

  return (
    <aside className="flex h-screen flex-col justify-between bg-white border-r border-border-light w-64 sticky top-0 left-0 z-20 hidden md:flex">
      <div className="flex flex-col gap-8 p-4">
        <div className="flex items-center gap-3 px-2">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-10"
            style={{ backgroundImage: `url("${SHOP_LOGO}")` }}
          ></div>
          <div className="flex flex-col">
            <h1 className="text-text-primary text-base font-bold leading-normal">Daily Mart</h1>
            <p className="text-text-secondary text-sm font-normal leading-normal">Kirana Store</p>
          </div>
        </div>

        <nav className="flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-text-secondary hover:bg-gray-100'
                }`}
              >
                <span className={`material-symbols-outlined ${isActive ? 'text-primary' : ''}`}>
                  {item.icon}
                </span>
                <p className={`text-sm font-medium leading-normal ${isActive ? 'font-semibold' : ''}`}>
                  {item.name}
                </p>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-2 p-4">
        <NavLink
          to="/settings"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
             location.pathname === '/settings' ? 'bg-gray-100 text-text-primary' : 'text-text-secondary hover:bg-gray-100'
          }`}
        >
          <span className="material-symbols-outlined">settings</span>
          <p className="text-sm font-medium leading-normal">Settings</p>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;