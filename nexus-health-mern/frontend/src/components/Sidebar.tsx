import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Mic, 
  Hand, 
  Scan, 
  MessageSquare, 
  AlertTriangle, 
  BarChart3, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  Activity,
  Bell
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (val: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const getMenuItems = () => {
    const role = user?.role || 'Doctor';
    const commonTop = [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    ];

    const doctorItems = [
      ...commonTop,
      { id: 'patients', icon: Users, label: 'Patients', path: '/patients' },
      { id: 'reports', icon: FileText, label: 'Reports', path: '/reports' },
      { id: 'voice', icon: Mic, label: 'Voice Prescribe', path: '/ai/voice' },
      { id: 'gesture', icon: Hand, label: 'Gesture Control', path: '/ai/gesture' },
      { id: 'face', icon: Scan, label: 'Face Recognition', path: '/ai/face' },
    ];

    const patientItems = [
      ...commonTop,
      { id: 'reports', icon: FileText, label: 'My Reports', path: '/reports' },
      { id: 'feedback', icon: MessageSquare, label: 'Feedback', path: '/feedback' },
    ];

    const staffItems = [
      ...commonTop,
      { id: 'patients', icon: Users, label: 'Patient Intake', path: '/patients' },
      { id: 'critical', icon: AlertTriangle, label: 'Critical Tracking', path: '/critical' },
      { id: 'analytics', icon: BarChart3, label: 'Analytics', path: '/analytics' },
    ];

    if (role === 'Patient') return patientItems;
    if (role === 'Staff') return staffItems;
    return doctorItems;
  };

  const menuItems = getMenuItems();

  return (
    <aside className={`${collapsed ? 'w-24' : 'w-72'} h-screen transition-all duration-500 glass border-r border-white/5 flex flex-col z-50 sticky top-0`}>
      <div className="p-6 flex items-center justify-between">
        {!collapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/40">
              <Activity className="text-white" size={24} />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white">Nexus Health</span>
          </motion.div>
        )}
        <button onClick={() => setCollapsed(!collapsed)} className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400">
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto scrollbar-hide">
        {!collapsed && <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Navigation</p>}
        {menuItems.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all group ${
              location.pathname === item.path 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
              : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
            }`}
          >
            <item.icon size={22} className={location.pathname === item.path ? '' : 'group-hover:scale-110 transition-transform'} />
            {!collapsed && <span className="text-sm font-bold tracking-tight">{item.label}</span>}
          </Link>
        ))}
      </nav>

      <div className="p-6 border-t border-white/5 space-y-4">
        <Link to="/notifications" className="flex items-center gap-4 px-4 py-3 rounded-2xl text-slate-400 hover:bg-slate-800/50 hover:text-white transition-all">
          <Bell size={22} />
          {!collapsed && <span className="text-sm font-bold">Notifications</span>}
        </Link>
        <Link to="/settings" className="flex items-center gap-4 px-4 py-3 rounded-2xl text-slate-400 hover:bg-slate-800/50 hover:text-white transition-all">
          <Settings size={22} />
          {!collapsed && <span className="text-sm font-bold">Settings</span>}
        </Link>
        <button onClick={logout} className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-red-400 hover:bg-red-400/10 transition-all">
          <LogOut size={22} />
          {!collapsed && <span className="text-sm font-bold">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
