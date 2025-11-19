import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import { CartItem, Product } from '../types';

const Billing: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [amountReceived, setAmountReceived] = useState<string>('');

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredProducts = useMemo(() => {
      if(!searchQuery) return PRODUCTS.slice(0, 8);
      return PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [searchQuery])

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.05; // 5% GST
  const total = subtotal + tax;
  const change = amountReceived ? parseFloat(amountReceived) - total : 0;

  return (
    <div className="p-4 lg:p-6 h-[calc(100vh-72px)] grid grid-cols-12 gap-6 overflow-hidden">
      {/* Left Panel: Item Lookup */}
      <div className="col-span-12 lg:col-span-4 xl:col-span-3 bg-white rounded-xl border border-border-light flex flex-col h-full shadow-sm">
        <div className="p-4 space-y-4 border-b border-border-light">
            <div>
                <h3 className="text-lg font-bold mb-2">Customer</h3>
                <div className="flex w-full items-center rounded-lg border border-border-light bg-background-light px-3 h-10">
                    <span className="material-symbols-outlined text-text-secondary">person_search</span>
                    <input 
                        className="flex-1 bg-transparent border-none focus:ring-0 text-sm ml-2 placeholder:text-text-secondary"
                        placeholder="Search by name or phone..."
                    />
                </div>
            </div>
            <div>
                 <h3 className="text-lg font-bold mb-2">Add Items</h3>
                 <div className="flex w-full items-center rounded-lg border border-border-light bg-background-light px-3 h-10">
                    <span className="material-symbols-outlined text-text-secondary">barcode_scanner</span>
                    <input 
                        className="flex-1 bg-transparent border-none focus:ring-0 text-sm ml-2 placeholder:text-text-secondary"
                        placeholder="Scan or search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
            <h4 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-3">Quick Add</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {filteredProducts.map(product => (
                    <button 
                        key={product.id}
                        onClick={() => addToCart(product)}
                        className="flex flex-col gap-2 p-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-border-light transition-all group text-left"
                    >
                        <div 
                            className="w-full aspect-square bg-cover bg-center rounded-md border border-border-light group-hover:border-primary/50 transition-colors"
                            style={{ backgroundImage: `url("${product.image}")` }}
                        ></div>
                        <div>
                            <p className="text-xs font-semibold text-text-primary truncate">{product.name}</p>
                            <p className="text-xs text-text-secondary">₹{product.price}</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
      </div>

      {/* Center Panel: Current Bill */}
      <div className="col-span-12 lg:col-span-5 xl:col-span-6 bg-white rounded-xl border border-border-light flex flex-col h-full shadow-sm">
        <div className="p-6 border-b border-border-light flex justify-between items-start">
            <div>
                <h2 className="text-2xl font-black text-text-primary">New Bill</h2>
                <p className="text-text-secondary">Order #00125</p>
            </div>
            <div className="flex gap-2">
                 <button className="px-3 py-1.5 text-sm font-bold text-text-primary bg-gray-100 rounded-lg hover:bg-gray-200">Hold</button>
                 <button onClick={() => setCart([])} className="px-3 py-1.5 text-sm font-bold text-danger border border-danger/30 rounded-lg hover:bg-danger/5">Clear</button>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
             <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 bg-white z-10">
                    <tr className="text-xs text-text-secondary border-b border-border-light">
                        <th className="py-2 font-bold">Item</th>
                        <th className="py-2 font-bold text-center">Qty</th>
                        <th className="py-2 font-bold text-right">Price</th>
                        <th className="py-2 font-bold text-right">Total</th>
                        <th className="py-2 w-8"></th>
                    </tr>
                </thead>
                <tbody>
                    {cart.map(item => (
                        <tr key={item.id} className="border-b border-border-light last:border-none">
                            <td className="py-3 text-sm font-medium text-text-primary">{item.name}</td>
                            <td className="py-3">
                                <div className="flex items-center justify-center gap-2">
                                    <button onClick={() => updateQuantity(item.id, -1)} className="size-6 flex items-center justify-center rounded bg-gray-100 hover:bg-gray-200 text-text-primary">-</button>
                                    <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, 1)} className="size-6 flex items-center justify-center rounded bg-gray-100 hover:bg-gray-200 text-text-primary">+</button>
                                </div>
                            </td>
                            <td className="py-3 text-sm text-right">₹{item.price}</td>
                            <td className="py-3 text-sm text-right font-bold">₹{item.price * item.quantity}</td>
                            <td className="py-3 text-right">
                                <button onClick={() => removeFromCart(item.id)} className="text-danger hover:bg-danger/10 rounded p-1">
                                    <span className="material-symbols-outlined text-lg block">close</span>
                                </button>
                            </td>
                        </tr>
                    ))}
                    {cart.length === 0 && (
                        <tr>
                            <td colSpan={5} className="py-10 text-center text-text-secondary">
                                <span className="material-symbols-outlined text-4xl mb-2 opacity-50">shopping_cart_off</span>
                                <p>Cart is empty</p>
                            </td>
                        </tr>
                    )}
                </tbody>
             </table>
        </div>

        <div className="p-6 bg-background-light border-t border-border-light rounded-b-xl">
            <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Subtotal</span>
                    <span className="font-medium">₹{subtotal.toFixed(2)}</span>
                </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Tax (5%)</span>
                    <span className="font-medium">₹{tax.toFixed(2)}</span>
                </div>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-border-light">
                <span className="text-xl font-bold text-text-primary">Grand Total</span>
                <span className="text-2xl font-black text-primary">₹{total.toFixed(2)}</span>
            </div>
        </div>
      </div>

      {/* Right Panel: Payment */}
      <div className="col-span-12 lg:col-span-3 xl:col-span-3 bg-white rounded-xl border border-border-light flex flex-col h-full shadow-sm p-6">
        <h3 className="text-lg font-bold mb-6">Payment Method</h3>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
            {['Cash', 'Card', 'UPI', 'Credit'].map((method) => (
                <button key={method} className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${method === 'Cash' ? 'border-primary bg-primary/5 text-primary' : 'border-transparent bg-background-light text-text-secondary hover:border-border-light'}`}>
                    <span className="material-symbols-outlined text-3xl mb-2">
                        {method === 'Cash' ? 'payments' : method === 'Card' ? 'credit_card' : method === 'UPI' ? 'qr_code_2' : 'receipt'}
                    </span>
                    <span className="text-sm font-bold">{method}</span>
                </button>
            ))}
        </div>

        <div className="space-y-4 mb-auto">
            <div>
                <label className="block text-xs font-bold text-text-secondary uppercase mb-1">Amount Received</label>
                <div className="relative">
                     <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary font-bold">₹</span>
                    <input 
                        type="number" 
                        value={amountReceived}
                        onChange={(e) => setAmountReceived(e.target.value)}
                        className="w-full h-12 pl-8 pr-4 rounded-lg border-border-light bg-background-light text-lg font-bold focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                        placeholder="0.00"
                    />
                </div>
            </div>
            {amountReceived && (
                <div className="flex justify-between items-center p-4 bg-primary/10 rounded-lg border border-primary/20">
                    <span className="text-sm font-bold text-primary">Change</span>
                    <span className="text-xl font-black text-primary">₹{change > 0 ? change.toFixed(2) : '0.00'}</span>
                </div>
            )}
        </div>
        
        <button className="w-full h-14 bg-success text-white rounded-xl font-bold text-lg shadow-md hover:shadow-lg hover:bg-success/90 transition-all flex items-center justify-center gap-2 mt-6">
            <span>Finalize Bill</span>
            <span className="material-symbols-outlined">arrow_forward</span>
        </button>

      </div>
    </div>
  );
};

export default Billing;