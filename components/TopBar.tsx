import React from 'react';
import { USER_AVATAR } from '../constants';

interface TopBarProps {
    title: string;
}

const TopBar: React.FC<TopBarProps> = ({ title }) => {
  return (
    <header className="flex items-center justify-between border-b border-border-light px-6 py-4 bg-white sticky top-0 z-10">
      <div className="flex items-center gap-8">
        <h2 className="text-text-primary text-xl font-bold leading-tight tracking-[-0.015em]">
          {title}
        </h2>
      </div>
      <div className="flex flex-1 items-center justify-end gap-4">
        <label className="relative flex-col min-w-40 !h-10 max-w-sm hidden md:flex">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-lg">
            search
          </span>
          <input
            className="w-full rounded-lg border border-border-light bg-background-light h-10 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 placeholder:text-text-secondary"
            placeholder="Search for products, customers..."
          />
        </label>
        <div className="flex gap-2">
          <button className="flex cursor-pointer items-center justify-center rounded-full h-10 w-10 bg-background-light text-text-secondary hover:bg-gray-200 transition-colors">
            <span className="material-symbols-outlined text-xl">notifications</span>
          </button>
        </div>
        <div
          className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 cursor-pointer ring-2 ring-offset-2 ring-transparent hover:ring-primary/20 transition-all"
          style={{ backgroundImage: `url("${USER_AVATAR}")` }}
        ></div>
      </div>
    </header>
  );
};

export default TopBar;