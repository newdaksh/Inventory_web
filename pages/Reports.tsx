import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { WEEKLY_SALES } from '../constants';

const Reports: React.FC = () => {
  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
                 <h1 className="text-3xl font-black text-text-primary">Sales Reports</h1>
                 <p className="text-text-secondary mt-1">Performance overview for the current week.</p>
            </div>
            <div className="flex gap-2">
                 <button className="flex items-center gap-2 px-4 py-2 bg-white border border-border-light rounded-lg text-sm font-medium hover:bg-gray-50">
                    <span className="material-symbols-outlined text-lg">download</span>
                    Export CSV
                 </button>
            </div>
       </div>

       {/* KPI Cards */}
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl border border-border-light shadow-sm">
                <p className="text-text-secondary font-medium text-sm">Total Revenue</p>
                <h3 className="text-3xl font-bold text-text-primary mt-2">₹50,700</h3>
                <p className="text-success text-sm font-bold mt-1">+12% <span className="text-text-secondary font-normal">vs last week</span></p>
            </div>
             <div className="bg-white p-6 rounded-xl border border-border-light shadow-sm">
                <p className="text-text-secondary font-medium text-sm">Total Orders</p>
                <h3 className="text-3xl font-bold text-text-primary mt-2">432</h3>
                <p className="text-success text-sm font-bold mt-1">+5% <span className="text-text-secondary font-normal">vs last week</span></p>
            </div>
             <div className="bg-white p-6 rounded-xl border border-border-light shadow-sm">
                <p className="text-text-secondary font-medium text-sm">Avg. Order Value</p>
                <h3 className="text-3xl font-bold text-text-primary mt-2">₹117</h3>
                <p className="text-danger text-sm font-bold mt-1">-2% <span className="text-text-secondary font-normal">vs last week</span></p>
            </div>
             <div className="bg-white p-6 rounded-xl border border-border-light shadow-sm">
                <p className="text-text-secondary font-medium text-sm">Total Customers</p>
                <h3 className="text-3xl font-bold text-text-primary mt-2">89</h3>
                <p className="text-success text-sm font-bold mt-1">+8% <span className="text-text-secondary font-normal">vs last week</span></p>
            </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Chart */}
            <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-border-light shadow-sm">
                <h3 className="text-lg font-bold text-text-primary mb-6">Revenue Trend</h3>
                <div className="h-[350px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={WEEKLY_SALES} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#4A90E2" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#4A90E2" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EAECEF" />
                            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#8A94A6', fontSize: 12}} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#8A94A6', fontSize: 12}} />
                            <Tooltip 
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                itemStyle={{ color: '#4A90E2', fontWeight: 'bold' }}
                            />
                            <Area type="monotone" dataKey="sales" stroke="#4A90E2" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Side Stats */}
            <div className="bg-white p-6 rounded-xl border border-border-light shadow-sm">
                <h3 className="text-lg font-bold text-text-primary mb-6">Category Performance</h3>
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between mb-2 text-sm">
                            <span className="font-medium text-text-primary">Dairy</span>
                            <span className="font-bold text-text-primary">45%</span>
                        </div>
                        <div className="w-full bg-background-light rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: '45%' }}></div>
                        </div>
                    </div>
                     <div>
                        <div className="flex justify-between mb-2 text-sm">
                            <span className="font-medium text-text-primary">Snacks</span>
                            <span className="font-bold text-text-primary">30%</span>
                        </div>
                        <div className="w-full bg-background-light rounded-full h-2">
                            <div className="bg-secondary h-2 rounded-full" style={{ width: '30%' }}></div>
                        </div>
                    </div>
                     <div>
                        <div className="flex justify-between mb-2 text-sm">
                            <span className="font-medium text-text-primary">Staples</span>
                            <span className="font-bold text-text-primary">15%</span>
                        </div>
                        <div className="w-full bg-background-light rounded-full h-2">
                            <div className="bg-warning h-2 rounded-full" style={{ width: '15%' }}></div>
                        </div>
                    </div>
                     <div>
                        <div className="flex justify-between mb-2 text-sm">
                            <span className="font-medium text-text-primary">Others</span>
                            <span className="font-bold text-text-primary">10%</span>
                        </div>
                        <div className="w-full bg-background-light rounded-full h-2">
                            <div className="bg-text-secondary h-2 rounded-full" style={{ width: '10%' }}></div>
                        </div>
                    </div>
                </div>
            </div>
       </div>
    </div>
  );
};

export default Reports;