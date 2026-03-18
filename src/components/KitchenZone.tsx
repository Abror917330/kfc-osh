"use client";
import React from 'react';
import { Clock, CheckCircle2 } from 'lucide-react';
import { Order } from '@/app/page';

interface Props { orders: Order[]; setOrders: any; setNotif: (msg: string) => void; }

export const KitchenZone = ({ orders, setOrders, setNotif }: Props) => {
    const pending = orders.filter(o => o.status === 'pending');

    const handleReady = (id: string, table: number) => {
        setOrders(orders.map(o => o.id === id ? { ...o, status: 'ready' } : o));
        setNotif(`🔔 ЗАКАЗ ДЛЯ СТОЛА #${table} ГОТОВ!`);
    };

    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-black tracking-tighter uppercase italic">Очередь (Кухня)</h2>
            {pending.length === 0 && <p className="text-gray-400 text-center py-20 font-bold italic uppercase">Пусто...</p>}
            {pending.map((o) => (
                <div key={o.id} className="bg-white p-6 rounded-[2.5rem] border-l-[12px] border-l-yellow-400 shadow-xl border border-gray-100 animate-in slide-in-from-right duration-300">
                    <div className="flex justify-between items-center mb-4 border-b border-gray-50 pb-2">
                        <span className="text-2xl font-black text-black">СТОЛ #{o.table}</span>
                        <div className="flex items-center gap-1 text-gray-400 text-xs font-bold"><Clock size={14} /> {o.time}</div>
                    </div>
                    <div className="space-y-1 mb-6">
                        {o.items.filter(it => it.type === 'food').map((it, idx) => (
                            <div key={idx} className="flex justify-between font-bold text-lg">
                                <span>• {it.name}</span> <span className="text-red-600">x1</span>
                            </div>
                        ))}
                    </div>
                    <button
                        onClick={() => handleReady(o.id, o.table)}
                        className="w-full bg-green-600 text-white py-4 rounded-2xl font-black text-lg active:scale-95 transition-all shadow-lg shadow-green-100"
                    >
                        ГОТОВО
                    </button>
                </div>
            ))}
        </div>
    );
};
