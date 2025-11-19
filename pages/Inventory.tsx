import React from 'react';
import { PRODUCTS } from '../constants';

const Inventory: React.FC = () => {
  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
            <h1 className="text-3xl font-black text-text-primary tracking-tight">Inventory</h1>
            <p className="text-text-secondary mt-1">Manage {PRODUCTS.length} products across various categories.</p>
        </div>
        <div className="flex gap-3">
             <button className="h-10 px-4 bg-white border border-border-light rounded-lg text-sm font-bold text-text-secondary hover:bg-gray-50 flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">filter_list</span>
                Filters
            </button>
            <button className="h-10 px-4 bg-primary text-white rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-primary/90 shadow-sm">
                <span className="material-symbols-outlined text-lg">add</span>
                Add Product
            </button>
        </div>
      </div>

      {/* Search Bar Area */}
      <div className="bg-white p-4 rounded-t-xl border border-border-light border-b-0 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">search</span>
            <input 
                className="w-full h-10 pl-10 pr-4 rounded-lg border border-border-light bg-background-light focus:ring-2 focus:ring-primary/50 focus:border-primary"
                placeholder="Search items by name, SKU..."
            />
        </div>
        <div className="flex gap-2">
            <select className="h-10 rounded-lg border border-border-light bg-background-light px-3 text-sm font-medium text-text-secondary focus:ring-primary">
                <option>All Categories</option>
                <option>Dairy</option>
                <option>Snacks</option>
                <option>Beverages</option>
            </select>
            <select className="h-10 rounded-lg border border-border-light bg-background-light px-3 text-sm font-medium text-text-secondary focus:ring-primary">
                <option>Stock Status</option>
                <option>In Stock</option>
                <option>Low Stock</option>
                <option>Out of Stock</option>
            </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-border-light rounded-b-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-background-light border-b border-border-light">
                    <tr>
                        <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Product</th>
                        <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">SKU</th>
                        <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Price</th>
                        <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Stock</th>
                        <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-right text-xs font-bold text-text-secondary uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border-light">
                    {PRODUCTS.map((product) => {
                        const isLowStock = product.stock <= product.reorderPoint;
                        const isOutOfStock = product.stock === 0;
                        return (
                            <tr key={product.id} className="hover:bg-gray-50 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div 
                                            className="w-10 h-10 rounded-lg bg-cover bg-center border border-border-light"
                                            style={{ backgroundImage: `url("${product.image}")`}}
                                        ></div>
                                        <div>
                                            <p className="text-sm font-semibold text-text-primary">{product.name}</p>
                                            <p className="text-xs text-text-secondary">{product.unit}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-text-secondary font-mono">{product.sku}</td>
                                <td className="px-6 py-4 text-sm font-medium text-text-primary">₹{product.price}</td>
                                <td className="px-6 py-4 text-sm font-medium text-text-primary">{product.stock}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                                        isOutOfStock ? 'bg-red-100 text-red-800' :
                                        isLowStock ? 'bg-yellow-100 text-yellow-800' :
                                        'bg-green-100 text-green-800'
                                    }`}>
                                        {isOutOfStock ? 'Out of Stock' : isLowStock ? 'Low Stock' : 'In Stock'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-1.5 rounded hover:bg-gray-200 text-text-secondary hover:text-primary">
                                            <span className="material-symbols-outlined text-lg">edit</span>
                                        </button>
                                        <button className="p-1.5 rounded hover:bg-gray-200 text-text-secondary hover:text-danger">
                                            <span className="material-symbols-outlined text-lg">delete</span>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
        <div className="px-6 py-4 border-t border-border-light bg-white flex items-center justify-between">
            <p className="text-sm text-text-secondary">Showing 1 to {PRODUCTS.length} of 24 entries</p>
            <div className="flex gap-1">
                <button className="px-3 py-1 rounded border border-border-light hover:bg-gray-50 text-sm disabled:opacity-50">Prev</button>
                <button className="px-3 py-1 rounded bg-primary text-white text-sm">1</button>
                <button className="px-3 py-1 rounded border border-border-light hover:bg-gray-50 text-sm">2</button>
                <button className="px-3 py-1 rounded border border-border-light hover:bg-gray-50 text-sm">Next</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Inventory;