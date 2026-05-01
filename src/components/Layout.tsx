import React, { useContext } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { AppContext } from '../App';
import Bot from './AIChat/Bot';
import { Pill, ShoppingCart, User, LayoutDashboard, Microscope, ShieldCheck, ChevronDown, Store as StoreIcon, Truck } from 'lucide-react';
import { cn } from '../lib/utils';
import { Role } from '../types';

export default function Layout() {
  const { user, setRole, cart } = useContext(AppContext);
  const location = useLocation();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navItems = [
    { name: 'Medicines', path: '/', icon: Pill, roles: ['customer', 'pharmacist', 'admin'] },
    { name: 'My Orders', path: '/orders', icon: ShoppingCart, roles: ['customer'] },
    { name: 'Deliveries', path: '/delivery', icon: Truck, roles: ['delivery_partner', 'admin'] },
    { name: 'Pharmacist Queue', path: '/pharmacist', icon: Microscope, roles: ['pharmacist', 'admin'] },
    { name: 'Store Management', path: '/admin', icon: StoreIcon, roles: ['admin'] },
    { name: 'Executive Dashboard', path: '/leadership', icon: LayoutDashboard, roles: ['senior_leadership', 'regional_manager', 'admin'] },
  ];

  const roles: Role[] = ['customer', 'pharmacist', 'senior_leadership', 'regional_manager', 'admin', 'delivery_partner'];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Banner - India Compliance Notice */}
      <div className="bg-primary-900 text-white text-[10px] py-1 text-center font-medium uppercase tracking-widest">
        Licensed by CDSCO India | GST Compliant Chain
      </div>
      
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <ShieldCheck className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-display font-bold text-gray-900 tracking-tight">MedChain <span className="text-primary-600 italic">India</span></span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.filter(item => item.roles.includes(user?.role || 'customer')).map(item => (
              <Link 
                key={item.path} 
                to={item.path}
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors relative",
                  location.pathname === item.path ? "text-primary-600" : "text-gray-500 hover:text-gray-900"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
                {item.path === '/orders' && cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                    {cartCount}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {/* Role Switcher for Demo */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-xs font-semibold bg-gray-100 px-3 py-1.5 rounded-full hover:bg-gray-200 transition-colors uppercase tracking-wider text-gray-600">
                {user?.role.replace('_', ' ')}
                <ChevronDown className="w-3 h-3" />
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl hidden group-hover:block z-50">
                <div className="p-2 space-y-1">
                  {roles.map(r => (
                    <button 
                      key={r}
                      onClick={() => setRole(r)}
                      className={cn(
                        "w-full text-left px-3 py-2 text-xs rounded-lg transition-colors",
                        user?.role === r ? "bg-primary-50 text-primary-700 font-bold" : "hover:bg-gray-50 text-gray-600"
                      )}
                    >
                      {r.replace('_', ' ').toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <button className="p-2 text-gray-400 hover:text-gray-600 relative">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 bg-gray-50 pb-24">
        <Outlet />
      </main>

      {/* Floating Chatbot */}
      <Bot />

      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-500">© 2026 MedChain India. All Rights Reserved. National Pharmacy License No: NPC-2026-IND.</p>
        </div>
      </footer>
    </div>
  );
}
