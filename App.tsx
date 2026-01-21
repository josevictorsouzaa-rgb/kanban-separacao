import React, { useState } from 'react';
import { View, Order, OrderStatus } from './types';
import { INITIAL_ORDERS } from './constants';
import Sidebar from './components/Sidebar';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import Kanban from './views/Kanban';
import Kiosk from './views/Kiosk';
import Admin from './views/Admin';

const App = () => {
  const [currentView, setCurrentView] = useState<View>(View.LOGIN);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [activeKioskOrder, setActiveKioskOrder] = useState<Order | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Authentication Mock
  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentView(View.DASHBOARD);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView(View.LOGIN);
  };

  // Order Management
  const handleCreateOrder = (newOrder: Partial<Order>) => {
    const order: Order = {
        id: `ORD-${Math.floor(Math.random() * 10000)}`,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit'}),
        slaLimit: '02:00',
        status: OrderStatus.BACKLOG,
        items: [],
        ...newOrder
    } as Order;
    
    setOrders([order, ...orders]);
  };

  const handleMoveStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  // Kiosk Logic
  const handleOpenKiosk = (order: Order) => {
    setActiveKioskOrder(order);
    setCurrentView(View.KIOSK);
  };

  const handleUpdateItemStatus = (orderId: string, itemId: string, status: 'FOUND' | 'NOT_FOUND') => {
    setOrders(prev => prev.map(o => {
        if (o.id !== orderId) return o;
        return {
            ...o,
            items: o.items.map(i => i.id === itemId ? { ...i, status } : i)
        };
    }));
    // Also update the local state for immediate feedback in kiosk
    if (activeKioskOrder && activeKioskOrder.id === orderId) {
        setActiveKioskOrder(prev => {
            if (!prev) return null;
            return {
                ...prev,
                items: prev.items.map(i => i.id === itemId ? { ...i, status } : i)
            };
        });
    }
  };

  const handleFinishKioskOrder = (orderId: string) => {
    handleMoveStatus(orderId, OrderStatus.DONE);
  };

  const handleKioskExit = () => {
    setActiveKioskOrder(null);
    setCurrentView(View.KANBAN);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  // Kiosk Mode overlays everything
  if (currentView === View.KIOSK && activeKioskOrder) {
    return (
        <Kiosk 
            order={activeKioskOrder} 
            onUpdateItem={handleUpdateItemStatus}
            onFinishOrder={handleFinishKioskOrder}
            onExit={handleKioskExit}
        />
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background-light">
      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        onLogout={handleLogout}
        isAdmin={true}
      />
      
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {currentView === View.DASHBOARD && (
            <Dashboard orders={orders} onCreateOrder={handleCreateOrder} />
        )}
        {currentView === View.KANBAN && (
            <Kanban orders={orders} onMoveStatus={handleMoveStatus} onOpenKiosk={handleOpenKiosk} />
        )}
        {currentView === View.ADMIN && (
            <Admin />
        )}
      </main>
    </div>
  );
};

export default App;