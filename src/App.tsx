import React from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';

export default function App() {
  return (
    <div className="flex h-screen w-full bg-background overflow-hidden relative">
      {/* Background glow effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-glow-cyan blur-[120px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-glow-purple blur-[120px] mix-blend-screen pointer-events-none" />
      
      <Sidebar />
      <main className="flex-1 h-full overflow-y-auto overflow-x-hidden p-6 relative z-10">
        <Dashboard />
      </main>
    </div>
  );
}
