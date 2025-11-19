import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { PRODUCTS, WEEKLY_SALES, RECENT_ACTIVITY } from '../constants';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const lowStockItems = PRODUCTS.filter((p) => p.stock <= p.reorderPoint).slice(0, 2);
  const topSelling = PRODUCTS.slice(0, 5); // Mock top selling

  return (
    <div className="p-6 lg:p-8 max-w-[1600px] mx-auto animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-xl font-bold text-text-primary">Today's Overview</h3>
        <div className="flex gap-3">
          <button onClick={() => navigate('/inventory')} className="flex items-center justify-center rounded-lg h-10 bg-white border border-border-light text-text-primary gap-2 text-sm font-medium px-4 hover:bg-gray-50 transition-colors">
            <span className="material-symbols-outlined text-lg">add_shopping_cart</span>
            <span>Add Item</span>
          </button>
          <button onClick={() => navigate('/billing')} className="flex items-center justify-center rounded-lg h-10 bg-primary text-white gap-2 text-sm font-bold px-4 hover:bg-primary/90 transition-colors shadow-sm hover:shadow-md">
            <span className="material-symbols-outlined text-lg">add_circle</span>
            <span>New Sale</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {[
          { label: "Today's Sales", value: "₹12,500", change: "+5.2% vs yesterday", positive: true },
          { label: "Today's Profit", value: "₹2,625", change: "+8.1% vs yesterday", positive: true },
          { label: "New Customers", value: "14", change: "-2 vs yesterday", positive: false },
        ].map((stat, idx) => (
          <div key={idx} className="flex flex-col gap-2 rounded-xl p-6 bg-white border border-border-light shadow-sm hover:shadow-md transition-shadow">
            <p className="text-text-secondary text-sm font-medium">{stat.label}</p>
            <p className="text-text-primary text-3xl font-bold">{stat.value}</p>
            <p className={`text-sm font-medium flex items-center gap-1 ${stat.positive ? 'text-secondary' : 'text-danger'}`}>
              <span className="material-symbols-outlined text-base">
                {stat.positive ? 'trending_up' : 'trending_down'}
              </span>
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left column: Chart and Low Stock */}
        <div className="xl:col-span-2 flex flex-col gap-6">
          {/* Chart */}
          <div className="flex flex-col gap-4 rounded-xl border border-border-light p-6 bg-white shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-text-primary text-lg font-bold">Weekly Sales Trend</p>
                <p className="text-text-secondary text-sm">Last 7 Days</p>
              </div>
              <p className="text-text-primary text-2xl font-bold">₹47,500</p>
            </div>
            <div className="h-[240px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEEKLY_SALES}>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#8A94A6', fontSize: 12 }} dy={10} />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="sales" radius={[4, 4, 0, 0]}>
                    {WEEKLY_SALES.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.day === 'Sat' ? '#4A90E2' : '#Dbeafe'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Low Stock Alerts */}
          {lowStockItems.length > 0 && (
            <div className="rounded-xl border border-warning/30 bg-warning/5 p-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-warning/20 p-2 rounded-full text-warning">
                  <span className="material-symbols-outlined text-2xl">warning</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-text-primary font-bold mb-3 text-lg">Low Stock Alerts</h4>
                  <div className="space-y-3">
                    {lowStockItems.map((item) => (
                      <div key={item.id} className="flex justify-between items-center bg-white p-4 rounded-lg border border-border-light shadow-sm">
                        <div>
                          <p className="font-semibold text-sm text-text-primary">{item.name} ({item.unit})</p>
                          <p className="text-xs text-warning font-bold mt-1">{item.stock} units remaining</p>
                        </div>
                        <button className="flex items-center justify-center rounded-md h-8 px-3 bg-primary/10 text-primary text-xs font-bold hover:bg-primary/20 transition-colors uppercase tracking-wide">
                          Reorder
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Top Selling & Recent Activity */}
        <div className="xl:col-span-1 flex flex-col gap-6">
          {/* Top Selling */}
          <div className="rounded-xl border border-border-light bg-white p-6 shadow-sm">
            <h4 className="text-text-primary font-bold mb-4 text-lg">Top 5 Best-Selling Products</h4>
            <div className="overflow-hidden">
              <table className="w-full">
                <tbody>
                  {topSelling.map((product) => (
                    <tr key={product.id} className="border-b border-border-light last:border-none group">
                      <td className="py-3 pr-3">
                        <div
                          className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg w-12 h-12 border border-border-light"
                          style={{ backgroundImage: `url("${product.image}")` }}
                        ></div>
                      </td>
                      <td className="py-3 w-full">
                        <p className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors">{product.name}</p>
                        <p className="text-xs text-text-secondary mt-0.5">{Math.floor(Math.random() * 100) + 50} units sold</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="rounded-xl border border-border-light bg-white p-6 shadow-sm">
            <h4 className="text-text-primary font-bold mb-4 text-lg">Recent Activity</h4>
            <ul className="space-y-5">
              {RECENT_ACTIVITY.map((activity) => (
                <li key={activity.id} className="flex items-start gap-4">
                  <div className={`flex items-center justify-center size-10 rounded-full shrink-0 ${
                    activity.type === 'sale' ? 'bg-secondary/10 text-secondary' :
                    activity.type === 'customer' ? 'bg-blue-500/10 text-blue-500' :
                    'bg-warning/10 text-warning'
                  }`}>
                    <span className="material-symbols-outlined text-xl">
                        {activity.type === 'sale' ? 'shopping_bag' : activity.type === 'customer' ? 'person_add' : 'inventory'}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text-primary">{activity.title}</p>
                    <p className="text-xs text-text-secondary mt-0.5">{activity.time}</p>
                  </div>
                  {activity.value && (
                    <p className="text-sm font-bold text-text-primary">{activity.value}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

        <button onClick={() => navigate('/ai-assistant')} className="fixed bottom-8 right-8 flex items-center justify-center w-14 h-14 bg-primary rounded-full text-white shadow-lg hover:bg-primary/90 hover:scale-105 transition-all z-50 group">
            <span className="material-symbols-outlined text-3xl group-hover:rotate-12 transition-transform">auto_awesome</span>
        </button>
    </div>
  );
};

export default Dashboard;