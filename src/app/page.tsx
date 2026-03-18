"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ChefHat, BarChart3, LogOut, Lock, BellRing } from 'lucide-react';

// Komponentlarni import qilamiz
import { WaiterZone } from '@/components/WaiterZone';
import { KitchenZone } from '@/components/KitchenZone';
import { AdminZone } from '@/components/AdminZone';

export type OrderStatus = 'pending' | 'ready' | 'served';
export interface OrderItem { id: number; name: string; price: number; type: 'food' | 'drink' }
export interface Order { id: string; items: OrderItem[]; table: number; status: OrderStatus; time: string; total: number }

export default function Home() {
  const [isLogged, setIsLogged] = useState(false);
  const [view, setView] = useState<'waiter' | 'kitchen' | 'admin'>('waiter');
  const [pass, setPass] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [notif, setNotif] = useState<string | null>(null);

  const handleLogin = () => {
    if (pass === "7777") {
      setIsLogged(true);
      setPass("");
    } else {
      alert("Неверный пароль! (Demo: 7777)");
    }
  };

  const addOrder = (items: OrderItem[], table: number) => {
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 5).toUpperCase(),
      items,
      table,
      status: items.some(i => i.type === 'food') ? 'pending' : 'served',
      time: new Date().toLocaleTimeString().slice(0, 5),
      total: items.reduce((a, b) => a + b.price, 0)
    };
    setOrders(prev => [newOrder, ...prev]);
    setNotif(`Заказ #${newOrder.id} отправлен!`);
  };

  useEffect(() => {
    if (notif) {
      const timer = setTimeout(() => setNotif(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notif]);

  if (!isLogged) {
    return (
      <div className="h-screen bg-[#E4002B] flex items-center justify-center p-6">
        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white p-8 rounded-[3rem] w-full max-w-sm shadow-2xl">
                    <input
            type="password" placeholder="Пароль (7777)"
            className="w-full p-4 bg-gray-50 border-2 rounded-2xl mb-4 font-bold text-black outline-none focus:border-red-600"
            value={pass} onChange={(e) => setPass(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          />
          <button onClick={handleLogin} className="w-full py-4 rounded-2xl bg-black text-white font-black uppercase tracking-widest active:scale-95 transition-all">Войти</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-24 text-black">
      <header className="bg-white border-b p-4 sticky top-0 z-50 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-red-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-black italic shadow-lg shadow-red-200">K</div>
          <span className="font-black uppercase tracking-tighter text-sm">KFC OSH</span>
        </div>
        <button onClick={() => setIsLogged(false)} className="p-2 text-red-600 bg-red-50 rounded-xl"><LogOut size={20} /></button>
      </header>

      <AnimatePresence>
        {notif && (
          <motion.div initial={{ y: -50 }} animate={{ y: 20 }} exit={{ y: -50 }} className="fixed top-16 left-0 right-0 z-50 flex justify-center px-4">
            <div className="bg-black text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-2 border border-gray-700">
              <BellRing size={16} className="text-red-500 animate-pulse" />
              <span className="font-bold text-sm">{notif}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="p-4 max-w-lg mx-auto">
        {view === 'waiter' && <WaiterZone addOrder={addOrder} orders={orders} setOrders={setOrders} />}
        {view === 'kitchen' && <KitchenZone orders={orders} setOrders={setOrders} setNotif={setNotif} />}
        {view === 'admin' && <AdminZone orders={orders} />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 flex justify-around shadow-xl z-50">
        {(['waiter', 'kitchen', 'admin'] as const).map((v) => (
          <button key={v} onClick={() => setView(v)} className={`flex flex-col items-center transition-all ${view === v ? 'text-red-600 scale-110' : 'text-gray-300'}`}>
            {v === 'waiter' ? <ShoppingBag size={24} /> : v === 'kitchen' ? <ChefHat size={24} /> : <BarChart3 size={24} />}
            <span className="text-[10px] font-black uppercase mt-1">{v === 'waiter' ? 'Заказы' : v === 'kitchen' ? 'Кухня' : 'Админ'}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
