import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useStore } from '../../store/useStore';

export default function Layout() {
  const { sidebarCollapsed } = useStore();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div
        className="flex-1 flex flex-col min-h-screen transition-all duration-300"
        style={{ paddingLeft: sidebarCollapsed ? '72px' : '260px' }}
      >
        <Navbar />
        <main className="flex-1 p-6 relative overflow-x-hidden cyber-grid-bg">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
