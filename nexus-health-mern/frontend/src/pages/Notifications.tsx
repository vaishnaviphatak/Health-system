import React from 'react';
import { Bell, Info, AlertTriangle, ShieldCheck, CheckCircle2 } from 'lucide-react';

const Notifications: React.FC = () => {
  const notifications = [
    { title: 'System Update', description: 'AI Neural model updated to v5.2. Accuracy improved by 14%.', type: 'info', icon: Info, time: '2h ago' },
    { title: 'New Report Generated', description: 'Patient #8271 report is now ready for clinical review.', type: 'success', icon: CheckCircle2, time: '4h ago' },
    { title: 'Security Alert', description: 'Unauthorized login attempt detected from IP: 192.168.1.1.', type: 'alert', icon: AlertTriangle, time: '1d ago' },
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header>
        <h1 className="text-3xl font-display font-bold text-white tracking-tight">System Alerts</h1>
        <p className="text-slate-400 mt-1 font-medium">Real-time logs and security notifications.</p>
      </header>

      <div className="space-y-4">
        {notifications.map((n, i) => (
          <div key={i} className="glass-card rounded-[32px] p-8 flex gap-6 items-start hover:bg-slate-800/50 transition-all border-l-4 border-l-blue-600">
             <div className="p-4 rounded-2xl bg-blue-600/10 text-blue-500">
                <n.icon size={24} />
             </div>
             <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                   <h3 className="text-lg font-bold text-white">{n.title}</h3>
                   <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{n.time}</span>
                </div>
                <p className="text-slate-400 font-medium leading-relaxed">{n.description}</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
