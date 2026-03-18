"use client";
import React, { useState } from 'react';
import { Plus, Minus, Utensils, Coffee, X, ReceiptText } from 'lucide-react';
import { OrderItem, Order } from '@/app/page';

interface Props { addOrder: (items: OrderItem[], table: number) => void; orders: Order[]; setOrders: any; }

export const WaiterZone = ({ addOrder, orders, setOrders }: Props) => {
    const [selectedTable, setSelectedTable] = useState<number | null>(null);
    const [cart, setCart] = useState<OrderItem[]>([]);

    const menu: OrderItem[] = [
        { id: 1, name: "Zinger Burger", price: 250, type: 'food' },
        { id: 2, name: "Coca-Cola 0.5", price: 70, type: 'drink' },
        { id: 3, name: "Twister Classic", price: 210, type: 'food' },
        { id: 4, name: "Чай", price: 30, type: 'drink' },
    ];

    // Tanlangan stolning barcha buyurtmalarini olish
    const activeOrdersForTable = orders.filter(o => o.table === selectedTable && o.status !== 'served');
    const tableTotal = activeOrdersForTable.reduce((sum, o) => sum + o.total, 0);

    // Mahsulotni o'chirish yoki sonini kamaytirish (Simulyatsiya)
    const removeItemFromOrder = (orderId: string, itemId: number) => {
        setOrders(orders.map(o => {
            if (o.id === orderId) {
                const newItems = o.items.filter((_, index) => index !== o.items.findIndex(i => i.id === itemId));
                return { ...o, items: newItems, total: newItems.reduce((s, i) => s + i.price, 0) };
            }
            return o;
        }).filter(o => o.items.length > 0)); // Agar ichida narsa qolmasa, zakaz o'chadi
    };

    return (
        <div className="space-y-6 pb-40">
            {/* 1. STOLLAR SETKASI */}
            <div className="grid grid-cols-5 gap-2">
                {Array.from({ length: 5 }, (_, i) => i + 1).map((t) => {
                    const hasOrder = orders.some(o => o.table === t && o.status !== 'served');
                    const isReady = orders.some(o => o.table === t && o.status === 'ready');

                    return (
                        <button
                            key={t}
                            onClick={() => setSelectedTable(t)}
                            className={`h-14 rounded-2xl border-2 font-black transition-all flex items-center justify-center
                ${selectedTable === t ? 'border-red-600 bg-red-50 text-red-600 scale-105' :
                                    isReady ? 'bg-green-500 border-green-600 text-white animate-pulse' :
                                        hasOrder ? 'bg-yellow-400 border-yellow-500 text-white' :
                                            'bg-white border-gray-100 text-gray-400'}`}
                        >
                            {t}
                        </button>
                    );
                })}
            </div>

            {selectedTable && (
                <div className="space-y-6 animate-in slide-in-from-bottom-4">

                    {/* 2. JORIY HISOB (TEKUSHIY CHEK) */}
                    <div className="bg-white rounded-[2rem] p-5 shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-black text-gray-900 flex items-center gap-2 uppercase text-sm">
                                <ReceiptText size={18} className="text-red-600" /> Чек стола #{selectedTable}
                            </h3>
                            <span className="font-black text-red-600 text-lg">{tableTotal} сом</span>
                        </div>

                        <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                            {activeOrdersForTable.length === 0 && <p className="text-center text-xs text-gray-400 py-2 italic">Нет активных заказов</p>}
                            {activeOrdersForTable.map(order =>
                                order.items.map((item, idx) => (
                                    <div key={`${order.id}-${idx}`} className="flex justify-between items-center bg-gray-50 p-3 rounded-xl">
                                        <span className="text-sm font-bold text-gray-700">{item.name}</span>
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-black">{item.price}с</span>
                                            <button
                                                onClick={() => removeItemFromOrder(order.id, item.id)}
                                                className="p-1 bg-white text-red-500 rounded-lg border hover:bg-red-50"
                                            >
                                                <Minus size={14} strokeWidth={3} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {tableTotal > 0 && (
                            <button
                                onClick={() => {
                                    setOrders(orders.map(o => o.table === selectedTable ? { ...o, status: 'served' } : o));
                                    setSelectedTable(null);
                                }}
                                className="w-full mt-4 py-3 bg-black text-white rounded-xl font-black text-xs uppercase tracking-widest active:scale-95 transition"
                            >
                                Закрыть и оплатить
                            </button>
                        )}
                    </div>

                    {/* 3. MENYU (QO'SHISH UCHUN) */}
                    <div className="space-y-3">
                        <h3 className="font-black text-xs text-gray-400 uppercase tracking-widest pl-2">Добавить в заказ</h3>
                        <div className="grid gap-2">
                            {menu.map(item => (
                                <div key={item.id} className="bg-white p-4 rounded-3xl flex justify-between items-center shadow-sm border border-gray-100">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2 rounded-xl ${item.type === 'food' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                                            {item.type === 'food' ? <Utensils size={18} /> : <Coffee size={18} />}
                                        </div>
                                        <span className="font-bold text-gray-800">{item.name}</span>
                                    </div>
                                    <button onClick={() => setCart([...cart, item])} className="bg-gray-100 text-black p-2 rounded-xl active:scale-90 transition">
                                        <Plus size={20} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* 4. SAVATCHA (FLOATING) */}
            {cart.length > 0 && selectedTable && (
                <div className="fixed bottom-24 left-4 right-4 bg-red-600 p-6 rounded-[2.5rem] text-white shadow-2xl flex justify-between items-center z-50 animate-in slide-in-from-bottom-10">
                    <div>
                        <p className="text-[10px] font-black uppercase opacity-70">Доп. заказ</p>
                        <p className="font-black text-xl leading-none">+{cart.reduce((a, b) => a + b.price, 0)} сом</p>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => setCart([])} className="p-3 bg-white/20 rounded-2xl"><X size={20} /></button>
                        <button onClick={() => { addOrder(cart, selectedTable); setCart([]); }} className="bg-white text-red-600 px-6 py-3 rounded-2xl font-black uppercase tracking-tighter">ОТПРАВИТЬ</button>
                    </div>
                </div>
            )}
        </div>
    );
};
