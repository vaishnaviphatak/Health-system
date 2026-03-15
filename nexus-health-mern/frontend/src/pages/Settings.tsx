import React from 'react';
import { Settings as SettingsIcon, User, Moon, Shield, Bell, Cloud, Laptop, Database } from 'lucide-react';

const Settings: React.FC = () => {
  const sections = [
    { title: 'Clinical Profile', icon: User, desc: 'Manage your professional credentials and clinic details.' },
    { title: 'System Aesthetics', icon: Moon, desc: 'Switch between Dark, Light, and High-Contrast modes.' },
    { title: 'Privacy & Security', icon: Shield, desc: 'Configure multi-factor authentication and data encryption.' },
    { title: 'AI Configuration', icon: Database, desc: 'Adjust neural model sensitivity and processing thresholds.' },
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header>
        <h1 className="text-3xl font-display font-bold text-white tracking-tight">Preferences</h1>
        <p className="text-slate-400 mt-1 font-medium">Customize your Nexus Health experience.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((s, i) => (
          <button key={i} className="glass-card rounded-[40px] p-8 text-left hover:bg-slate-800/50 transition-all group border-white/5">
             <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 mb-6">
                <s.icon size={28} />
             </div>
             <h3 className="text-xl font-bold text-white mb-2">{s.title}</h3>
             <p className="text-sm text-slate-500 font-medium leading-relaxed">{s.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Settings;
