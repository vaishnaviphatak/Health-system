import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
  Users, FileText, Upload, Activity, 
  TrendingUp, ArrowUpRight, ArrowDownRight, Clock 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';
import { motion } from 'framer-motion';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<any>({ totalPatients: 0, totalReports: 0, recentActivity: [] });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/analytics/stats');
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  const chartData = [
    { name: 'Mon', count: 4 },
    { name: 'Tue', count: 7 },
    { name: 'Wed', count: 5 },
    { name: 'Thu', count: 12 },
    { name: 'Fri', count: 9 },
    { name: 'Sat', count: 15 },
    { name: 'Sun', count: 10 },
  ];

  const cards = [
    { title: 'Total Patients', value: stats.totalPatients, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10', trend: '+12%', up: true },
    { title: 'Reports Generated', value: stats.totalReports, icon: FileText, color: 'text-emerald-500', bg: 'bg-emerald-500/10', trend: '+5%', up: true },
    { title: 'Files Uploaded', value: '1,284', icon: Upload, color: 'text-amber-500', bg: 'bg-amber-500/10', trend: '-2%', up: false },
    { title: 'AI Usage (Avg)', value: '94%', icon: Activity, color: 'text-indigo-500', bg: 'bg-indigo-500/10', trend: '+18%', up: true },
  ];

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl font-display font-bold text-white tracking-tight">Clinical Overview</h1>
        <p className="text-slate-400 mt-2 font-medium">Welcome back, Dr. Sterling. Here's your clinic status for today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={card.title} 
            className="glass-card p-6 rounded-[32px] hover:border-slate-700 transition-colors group cursor-default"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-4 rounded-2xl ${card.bg} ${card.color} group-hover:scale-110 transition-transform duration-300`}>
                <card.icon size={24} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${card.up ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                {card.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {card.trend}
              </div>
            </div>
            <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-1">{card.title}</p>
            <p className="text-3xl font-display font-bold text-white tracking-tight">{card.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card rounded-[40px] p-8 overflow-hidden">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold text-white">Patient Intake Trends</h3>
              <p className="text-sm text-slate-500 font-medium">Weekly performance comparison</p>
            </div>
            <div className="flex bg-slate-800 p-1 rounded-xl">
              <button className="px-4 py-1.5 text-xs font-bold bg-blue-600 text-white rounded-lg">Week</button>
              <button className="px-4 py-1.5 text-xs font-bold text-slate-400">Month</button>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '16px', color: '#fff' }}
                  itemStyle={{ color: '#60a5fa' }}
                />
                <Area type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card rounded-[40px] p-8">
          <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {stats.recentActivity.length > 0 ? stats.recentActivity.map((activity: any, i: number) => (
              <div key={i} className="flex gap-4 items-start group">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-blue-600/20 group-hover:text-blue-400 transition-colors">
                  <Clock size={18} className="text-slate-500 group-hover:text-blue-400" />
                </div>
                <div className="flex-1 pb-4 border-b border-slate-800 last:border-0">
                  <p className="text-sm font-bold text-white">{activity.name} registered</p>
                  <p className="text-xs text-slate-500 mt-1 font-medium">{new Date(activity.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            )) : (
              <p className="text-slate-500 italic text-center py-10">No recent activity found.</p>
            )}
          </div>
          <button className="w-full mt-6 py-3 rounded-2xl bg-slate-800 text-slate-300 font-bold text-sm hover:bg-slate-700 transition-colors">View All Timeline</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
