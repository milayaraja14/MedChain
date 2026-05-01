import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import MedicineList from './components/Customer/MedicineList';
import LeadershipDashboard from './components/Dashboard/Leadership';
import OrdersList from './components/Customer/OrdersList';
import PharmacistDashboard from './components/Dashboard/Pharmacist';
import StoreAdmin from './components/Dashboard/StoreAdmin';
import DeliveryPartner from './components/Dashboard/DeliveryPartner';
import { Medicine, Role, User } from './types';

// App Context
export const AppContext = React.createContext<{
  user: User | null;
  setRole: (role: Role) => void;
  cart: any[];
  addToCart: (med: Medicine) => void;
}>({
  user: null,
  setRole: () => {},
  cart: [],
  addToCart: () => {},
});

export default function App() {
  const [role, setRoleState] = useState<Role>('customer');
  const [cart, setCart] = useState<any[]>([]);
  
  const user: User = {
    userId: 'mock-user-123',
    fullName: 'Test User',
    email: 'test@medchain.in',
    role: role,
    createdAt: new Date().toISOString(),
  };

  const setRole = (newRole: Role) => {
    setRoleState(newRole);
  };

  const addToCart = (med: Medicine) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === med.id);
      if (exists) {
        return prev.map(item => item.id === med.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...med, quantity: 1 }];
    });
  };

  return (
    <AppContext.Provider value={{ user, setRole, cart, addToCart }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<MedicineList />} />
            <Route path="orders" element={<OrdersList />} />
            <Route path="leadership" element={<LeadershipDashboard />} />
            <Route path="pharmacist" element={<PharmacistDashboard />} />
            <Route path="admin" element={<StoreAdmin />} />
            <Route path="delivery" element={<DeliveryPartner />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppContext.Provider>
  );
}
