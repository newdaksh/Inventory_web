import React from 'react';

const Settings: React.FC = () => {
  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary">General Settings</h1>
        <p className="text-text-secondary mt-1">Manage your store's basic information and preferences.</p>
      </div>

      <div className="flex flex-col gap-8">
        {/* Localization */}
        <div className="bg-white rounded-xl border border-border-light shadow-sm">
          <div className="p-6 border-b border-border-light">
            <h2 className="text-lg font-bold text-text-primary">Localization</h2>
            <p className="text-sm text-text-secondary mt-1">Set your preferred language and currency.</p>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="block">
              <span className="text-sm font-semibold text-text-primary mb-2 block">App Language</span>
              <select className="w-full h-12 rounded-lg border border-border-light bg-background-light px-3">
                <option>English</option>
                <option>Hindi</option>
                <option>Gujarati</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-text-primary mb-2 block">Currency</span>
              <select className="w-full h-12 rounded-lg border border-border-light bg-background-light px-3">
                <option>Indian Rupee (₹)</option>
                <option>US Dollar ($)</option>
              </select>
            </label>
          </div>
        </div>

        {/* Tax Config */}
         <div className="bg-white rounded-xl border border-border-light shadow-sm">
          <div className="p-6 border-b border-border-light">
            <h2 className="text-lg font-bold text-text-primary">Tax Configuration</h2>
            <p className="text-sm text-text-secondary mt-1">Set default tax rates.</p>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="block">
              <span className="text-sm font-semibold text-text-primary mb-2 block">Default Tax Rate (%)</span>
              <div className="relative">
                <input type="number" className="w-full h-12 rounded-lg border border-border-light bg-background-light px-3 pr-10" placeholder="18" />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary">%</span>
              </div>
            </label>
          </div>
        </div>

        <div className="flex justify-end">
            <button className="px-6 py-3 bg-primary text-white font-bold rounded-lg shadow-sm hover:bg-primary/90 transition-colors">
                Save Changes
            </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;