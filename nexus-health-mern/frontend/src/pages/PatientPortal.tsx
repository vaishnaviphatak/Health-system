import React from 'react';
import { User, Calendar, FileText, Activity, MessageSquare, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const PatientPortal: React.FC = () => {
  const stats = [
    { label: 'Assigned Doctor', value: 'Dr. Sterling', icon: User, color: 'text-blue-500' },
    { label: 'Next Appointment', value: 'Mar 20, 10:00 AM', icon: Calendar, color: 'text-emerald-500' },
    { label: 'Reports Ready', value: '3 New', icon: FileText, color: 'text-amber-500' },
  ];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold text-white tracking-tight">Patient Portal</h1>
        <p className="text-slate-400 mt-1 font-medium">Manage your clinical care and access health records securely.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {stats.map((s, i) => (
           <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            key={s.label} className="glass-card rounded-[32px] p-8"
           >
              <div className={`w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center mb-6 ${s.color}`}>
                 <s.icon size={24} />
              </div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{s.label}</p>
              <p className="text-2xl font-display font-bold text-white">{s.value}</p>
           </motion.div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
         <div className="lg:col-span-8 space-y-6">
            <div className="glass-card rounded-[40px] p-10 h-full">
               <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                  <Activity className="text-blue-500" /> Recent Vital History
               </h3>
               <div className="space-y-4">
                  {[1, 2, 3].map((entry) => (
                    <div key={entry} className="flex justify-between items-center p-6 bg-slate-800/30 rounded-2xl border border-white/5">
                       <div className="flex gap-4">
                          <div className="p-3 rounded-xl bg-slate-800 text-slate-400">
                             <Clock size={20} />
                          </div>
                          <div>
                             <p className="font-bold text-white">General Checkup</p>
                             <p className="text-xs text-slate-500 font-medium italic">Completed by Dr. Sterling</p>
                          </div>
                       </div>
                       <span className="text-sm font-bold text-slate-300">Mar {12 - entry}, 2026</span>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         <div className="lg:col-span-4 space-y-6">
            <div className="glass-card rounded-[32px] p-8 bg-blue-600/10 border-blue-500/20">
               <MessageSquare className="text-blue-500 mb-4" size={32} />
               <h3 className="text-xl font-bold text-white mb-2">Patient Feedback</h3>
               <p className="text-sm text-slate-400 font-medium leading-relaxed mb-6">
                  Help us improve your healthcare experience by providing feedback on your recent appointments.
               </p>
               <a href="/feedback" className="block text-center bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition-all">
                  Submit Feedback
               </a>
            </div>
         </div>
      </div>
    </div>
  );
};

export default PatientPortal;
