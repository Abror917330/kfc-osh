"use client";
import React from 'react';
import { 
  TrendingUp, Users, DollarSign, 
  ShoppingBag, CheckCircle, ListOrdered, ChevronRight
} from 'lucide-react';
import { Order } from '@/app/page';

export const AdminZone = ({ orders }: { orders: Order[] }) => {
  // Hisob-kitoblar
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const completedOrders = orders.filter(o => o.status === 'served');
  
  // Nimalar sotilganini sanash
  const allItems = orders.flatMap(o => o.items);
  const salesSummary = allItems.reduce((acc: any, item) => {
    acc[item.name] = (acc[item.name] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6 pb-28 animate-in fade-in duration-500">
      <div className="flex justify-between items-end px-2">
        <div>
          <p className="text-[10px] font-black text-red-600 uppercase tracking-[0.3em]">Отчетность</p>
          <h2 className="text-3xl font-black text-gray-900 italic">ГЛАВНЫЙ АДМИН</h2>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Сегодня</p>
          <p className="text-lg font-black text-gray-800">{new Date().toLocaleDateString()}</p>
        </div>
      </div>

      {/* ASOSIY KASSA */}
      <div className="bg-gray-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
        <div className="absolute -right-6 -top-6 bg-red-600 w-32 h-32 rounded-full blur-[70px] opacity-40"></div>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Общая выручка за смену</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-5xl font-black tracking-tighter">{totalRevenue.toLocaleString()}</h3>
          <span className="text-xl font-bold text-red-500 italic uppercase">сом</span>
        </div>
        <div className="mt-6 flex gap-4">
          <div className="bg-white/10 p-3 rounded-2xl border border-white/10 flex-1 text-center">
            <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Чеков</p>
            <p className="text-xl font-black">{orders.length}</p>
          </div>
          <div className="bg-white/10 p-3 rounded-2xl border border-white/10 flex-1 text-center">
            <p className="text-[10px] text-gray-400 uppercase font-bold mb-1">Средний чек</p>
            <p className="text-xl font-black">{orders.length > 0 ? Math.round(totalRevenue/orders.length) : 0}</p>
          </div>
        </div>
      </div>

      {/* NIMALAR SOTILDI (TOP TAOMLAR) */}
      <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm">
        <h4 className="font-black text-xs uppercase tracking-widest mb-4 flex items-center gap-2 text-gray-400">
          <ListOrdered size={16} className="text-red-600" /> Популярные блюда
        </h4>
        <div className="space-y-3">
          {Object.entries(salesSummary).map(([name, count]: any) => (
            <div key={name} className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl">
              <span className="font-bold text-gray-800">{name}</span>
              <div className="flex items-center gap-3">
                <span className="text-xs font-black text-gray-400">{count} шт.</span>
                <span className="text-sm font-black text-red-600">{(count * 250).toLocaleString()} с</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* YOPILGAN CHEKLAR (TARIX) */}
      <div className="space-y-3">
        <h4 className="font-black text-xs uppercase tracking-widest pl-2 text-gray-400">История закрытых столов</h4>
        {orders.filter(o => o.status === 'served').map((order) => (
          <div key={order.id} className="bg-white p-5 rounded-[2rem] border border-gray-100 flex justify-between items-center shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
                <CheckCircle size={20}/>
              </div>
              <div>
                <p className="font-black text-gray-900">Стол #{order.table}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{order.time}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-black text-gray-900">{order.total} сом</p>
              <p className="text-[9px] text-green-500 font-bold uppercase tracking-widest">Успешно</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
