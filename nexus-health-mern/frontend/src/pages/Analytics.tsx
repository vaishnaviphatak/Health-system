import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { Target, TrendingUp, Users, Activity } from 'lucide-react';

const Analytics: React.FC = () => {
  const data = [
    { name: 'Jan', reports: 45, patients: 30 },
    { name: 'Feb', reports: 52, patients: 38 },
    { name: 'Mar', reports: 48, patients: 45 },
    { name: 'Apr', reports: 61, patients: 50 },
    { name: 'May', reports: 55, patients: 52 },
    { name: 'Jun', reports: 67, patients: 58 },
  ];

  const aiUsage = [
    { name: 'Voice', value: 400 },
    { name: 'Gesture', value: 300 },
    { name: 'Face', value: 300 },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b'];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold text-white tracking-tight">Clinical Intelligence</h1>
        <p className="text-slate-400 mt-1 font-medium">Deep insights into clinic performance and patient outcomes.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card rounded-[40px] p-10">
           <h3 className="text-xl font-bold text-white mb-8">System Throughput</h3>
           <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '16px' }} />
                    <Bar dataKey="reports" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="patients" fill="#10b981" radius={[6, 6, 0, 0]} />
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className="glass-card rounded-[40px] p-10">
           <h3 className="text-xl font-bold text-white mb-8">AI Tool Engagement</h3>
           <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie data={aiUsage} innerRadius={80} outerRadius={120} paddingAngle={8} dataKey="value">
                       {aiUsage.map((_, index) => (
                         <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                       ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '16px' }} />
                 </PieChart>
              </ResponsiveContainer>
           </div>
           <div className="flex justify-center gap-8 mt-4">
              {aiUsage.map((item, i) => (
                <div key={item.name} className="flex items-center gap-2">
                   <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                   <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{item.name}</span>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
