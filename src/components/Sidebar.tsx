import React from 'react';
import { motion } from 'framer-motion';
import { Activity, BatteryCharging, HardDrive, ShieldCheck, Settings, Smartphone } from 'lucide-react';
import { cn } from '../lib/utils';

export function Sidebar() {
  const items = [
    { icon: Activity, label: 'Overview', active: true },
    { icon: BatteryCharging, label: 'Battery' },
    { icon: HardDrive, label: 'Storage' },
    { icon: ShieldCheck, label: 'Security' },
    { icon: Smartphone, label: 'Diagnostics' },
  ];

  return (
    <motion.aside 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-64 h-full border-r border-white/10 glass-panel flex flex-col z-20 m-4 shadow-2xl"
      style={{ borderRadius: '24px' }}
    >
      <div className="p-6 flex items-center space-x-3 border-b border-white/5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-cyan to-accent-blue flex items-center justify-center shadow-[0_0_15px_rgba(0,242,254,0.5)]">
          <Smartphone className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-purple">NexusAI</h1>
      </div>

      <nav className="flex-1 py-8 px-4 space-y-3">
        {items.map((item, idx) => (
          <motion.button
            key={item.label}
            whileHover={{ x: 5 }}
            className={cn(
              "w-full flex items-center space-x-4 px-4 py-3 rounded-xl transition-all duration-300",
              item.active ? "bg-white/10 text-accent-cyan shadow-[inset_0_0_20px_rgba(0,242,254,0.1)] border border-accent-cyan/20" : "text-gray-400 hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium text-sm tracking-wide">{item.label}</span>
          </motion.button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <button className="w-full flex items-center space-x-4 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all">
          <Settings className="w-5 h-5" />
          <span className="font-medium text-sm">Settings</span>
        </button>
      </div>
    </motion.aside>
  );
}
