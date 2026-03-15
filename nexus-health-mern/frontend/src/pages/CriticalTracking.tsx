import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AlertTriangle, User, Activity, ChevronRight, Search, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

const CriticalTracking: React.FC = () => {
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCriticalPatients();
  }, []);

  const fetchCriticalPatients = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/patients');
      // Filter for medium and high critical levels
      const critical = res.data.filter((p: any) => p.criticalLevel === 'High' || p.criticalLevel === 'Medium');
      setPatients(critical);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight flex items-center gap-4">
            Critical Level Tracking <AlertTriangle className="text-amber-500" size={32} />
          </h1>
          <p className="text-slate-400 mt-1 font-medium">Real-time priority monitoring for unstable clinical cases.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="bg-slate-900/50 p-2 pl-6 rounded-2xl border border-slate-800 flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Monitoring Active</span>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {patients.map((patient) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            key={patient._id} 
            className={`glass-card rounded-[32px] p-8 border-l-8 ${patient.criticalLevel === 'High' ? 'border-l-red-500 bg-red-500/5' : 'border-l-amber-500 bg-amber-500/5'}`}
          >
            <div className="flex flex-col md:flex-row justify-between gap-8">
               <div className="flex gap-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${patient.criticalLevel === 'High' ? 'bg-red-500/20 text-red-500' : 'bg-amber-500/20 text-amber-500'}`}>
                     <User size={32} />
                  </div>
                  <div>
                     <h3 className="text-2xl font-bold text-white mb-2">{patient.name}</h3>
                     <div className="flex flex-wrap gap-2">
                        {patient.conditions.map((c: string) => (
                          <span key={c} className="bg-slate-800 text-slate-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-white/5">
                             {c}
                          </span>
                        ))}
                     </div>
                  </div>
               </div>

               <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="space-y-1">
                     <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Vitals Status</p>
                     <div className="flex items-center gap-2 text-white">
                        <Activity size={18} className="text-blue-500" />
                        <span className="font-display font-bold text-xl">Unstable</span>
                     </div>
                  </div>
                  <div className="space-y-1">
                     <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Urgency</p>
                     <p className={`font-display font-bold text-xl ${patient.criticalLevel === 'High' ? 'text-red-500' : 'text-amber-500'}`}>
                        {patient.criticalLevel}
                     </p>
                  </div>
                  <div className="flex items-center">
                     <button className="bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-2xl font-bold transition-all text-sm border border-white/10">
                        Dispatch Response
                     </button>
                  </div>
               </div>
            </div>
          </motion.div>
        ))}

        {patients.length === 0 && !loading && (
          <div className="glass-card rounded-[40px] p-24 text-center">
             <div className="w-20 h-20 rounded-3xl bg-slate-800 flex items-center justify-center mx-auto mb-6 text-slate-500">
                <Activity size={40} />
             </div>
             <h3 className="text-xl font-bold text-white mb-2">No Critical Cases</h3>
             <p className="text-slate-500 font-medium">All monitored patients are currently within stable thresholds.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CriticalTracking;
