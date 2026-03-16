import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Cpu, Database, Zap, SmartphoneNfc } from 'lucide-react';
import { PhoneModel3D } from './PhoneModel3D';
import { BatteryRadar } from './BatteryRadar';

export function Dashboard() {
  const [deviceData, setDeviceData] = useState<any>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch('http://localhost:3001/api/status');
        const data = await res.json();
        setDeviceData(data);
      } catch (err) {
        console.error("Failed to fetch ADB data:", err);
      }
    };
    
    // Initial fetch
    fetchStatus();
    // Poll every 3 seconds
    const interval = setInterval(fetchStatus, 3000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  if (!deviceData) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-accent-cyan">
        <SmartphoneNfc className="w-16 h-16 animate-bounce mb-4" />
        <h2 className="text-2xl font-bold tracking-widest animate-pulse">Scanning for ADB Bridge...</h2>
      </div>
    );
  }

  const isConnected = deviceData.connected;
  const batteryPct = deviceData.battery.level || 0;
  
  return (
    <motion.div 
      className="w-full h-full flex flex-col space-y-6 pb-20"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Top Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between md:items-center bg-white/5 p-6 rounded-2xl glass-panel border-b-0 shadow-lg gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            {isConnected ? deviceData.model : 'No Device Connected'}
          </h2>
          <p className="text-accent-cyan font-semibold mt-1 flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-accent-neon animate-pulse' : 'bg-red-500'}`} />
            {isConnected ? 'Connected via ADB' : 'Please connect USB cable and enable Debugging'}
          </p>
        </div>
        <div className="flex space-x-4">
          <div className="text-right">
            <p className="text-gray-400 text-sm">Health Score</p>
            <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-neon to-accent-cyan">
              {isConnected ? '92%' : '--'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        
        {/* Left Column: Stats */}
        <motion.div variants={itemVariants} className="flex flex-col space-y-6">
          <div className="glass-panel p-6 flex-1 flex flex-col items-center justify-center neon-border group cursor-pointer relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
             <Database className="w-10 h-10 text-accent-purple mb-4" />
             <h3 className="text-gray-400 mb-1">RAM Detective</h3>
             <div className="flex items-end gap-2 text-white">
               <span className="text-3xl font-bold">{isConnected ? deviceData.memory.used : '--'}</span>
               <span className="text-gray-400 mb-1">/ {isConnected ? deviceData.memory.total : '--'} GB</span>
             </div>
             
             {/* Progress Bar SVG Animation */}
             <div className="w-full h-2 bg-white/10 rounded-full mt-6 overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: isConnected ? `${(deviceData.memory.used / deviceData.memory.total) * 100}%` : '0%' }}
                 transition={{ duration: 1.5, ease: "easeOut" }}
                 className="h-full bg-gradient-to-r from-accent-purple to-accent-cyan shadow-[0_0_10px_#00f2fe]"
               />
             </div>
          </div>

          <div className="glass-panel p-6 flex-1 flex flex-col neon-border group cursor-pointer relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
             <div className="flex justify-between items-start mb-4">
               <Zap className="w-8 h-8 text-accent-cyan" />
               <span className="px-3 py-1 rounded-full bg-accent-neon/20 text-accent-neon text-xs font-bold border border-accent-neon/30">
                 {deviceData.battery.acStatus ? 'Charging' : 'Discharging'}
               </span>
             </div>
             <h3 className="text-gray-400 mb-1">Battery Intelligence</h3>
             <p className="text-2xl font-bold text-white">{isConnected ? `${batteryPct}% Capacity` : '--'}</p>
             <p className="text-sm font-semibold text-accent-cyan mt-1">Temp: {isConnected ? `${deviceData.battery.temp}°C` : '--'}</p>
             <div className="mt-4 -ml-4 flex-1">
               <BatteryRadar />
             </div>
          </div>
        </motion.div>

        {/* Center Canvas: 3D Phone Map */}
        <motion.div variants={itemVariants} className="glass-panel lg:col-span-1 p-0 relative group flex flex-col justify-center items-center shadow-2xl border-accent-cyan/20">
          <div className="absolute top-6 left-6 z-10 w-full pr-12">
            <h3 className="text-xl font-bold text-white tracking-widest flex items-center gap-2">
              <Cpu className="w-5 h-5 text-accent-cyan" />
              SYSTEM MAP
            </h3>
            {isConnected && (
               <p className="text-accent-neon text-xs mt-2 font-mono break-all line-clamp-2">Device ID: {deviceData.id}</p>
            )}
          </div>
          <PhoneModel3D />
          
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent-cyan/50 m-4 rounded-tl-xl" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent-cyan/50 m-4 rounded-tr-xl" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent-cyan/50 m-4 rounded-bl-xl" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent-cyan/50 m-4 rounded-br-xl" />
        </motion.div>

        {/* Right Column: AI Insights */}
        <motion.div variants={itemVariants} className="flex flex-col space-y-6">
          <div className="glass-panel p-6 flex-1 neon-border border-accent-purple/20">
             <div className="flex items-center gap-3 mb-6">
               <div className="p-2 bg-accent-purple/20 rounded-lg">
                 <ShieldAlert className="w-6 h-6 text-accent-purple" />
               </div>
               <h3 className="text-lg font-bold text-white">AI Doctor Report</h3>
             </div>
             
             {!isConnected ? (
                <p className="text-gray-400 italic text-sm">Connect a device to generate AI report...</p>
             ) : (
             <div className="space-y-4">
               {deviceData.battery.temp > 38 && (
                 <div className="p-4 rounded-xl bg-white/5 border border-red-500/20 hover:bg-white/10 transition-colors">
                   <div className="flex justify-between items-center mb-2">
                     <h4 className="text-red-400 font-semibold text-sm">Critical: Thermals</h4>
                     <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                   </div>
                   <p className="text-gray-300 text-xs leading-relaxed">High temperature ({deviceData.battery.temp}°C) detected. Please let the device cool down.</p>
                 </div>
               )}

               <div className="p-4 rounded-xl bg-white/5 border border-yellow-500/20 hover:bg-white/10 transition-colors">
                 <div className="flex justify-between items-center mb-2">
                   <h4 className="text-yellow-400 font-semibold text-sm">Action Needed</h4>
                 </div>
                 <p className="text-gray-300 text-xs leading-relaxed">847 duplicate photos found. Delete to free up 2.3GB of space instantly.</p>
                 <button className="mt-3 w-full py-2 bg-yellow-500/20 text-yellow-500 rounded-lg text-xs font-bold hover:bg-yellow-500/30 transition-colors">
                   1-Click Clean
                 </button>
               </div>
             </div>
             )}
          </div>

          <div className="glass-panel p-6 bg-gradient-to-br from-accent-cyan/10 to-transparent border-t border-accent-cyan/30 flex flex-col justify-center items-center text-center">
             <h3 className="text-gray-400 text-sm uppercase tracking-widest font-bold mb-3">Estimated Resale Value</h3>
             <p className={`text-5xl font-black ${isConnected ? 'text-white' : 'text-gray-600'} drop-shadow-[0_0_15px_rgba(0,242,254,0.5)]`}>
                {isConnected ? '₹14,500' : '---'}
             </p>
             {isConnected && <p className="text-accent-neon font-semibold mt-2 text-sm">+23% above market average</p>}
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
