import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Plus, 
  Search, 
  User, 
  Phone, 
  Trash2, 
  Edit2, 
  X, 
  AlertCircle,
  Stethoscope,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';

const Patients: React.FC = () => {
  const { user } = useAuth();
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    contact: '',
    conditions: '',
    criticalLevel: 'Low'
  });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/patients');
      setPatients(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = {
        ...formData,
        conditions: formData.conditions.split(',').map(c => c.trim()),
        assignedDoctor: user?.role === 'Doctor' ? user.id : undefined
      };
      await axios.post('http://localhost:5000/api/patients', data);
      setIsModalOpen(false);
      setFormData({ name: '', age: '', gender: 'Male', contact: '', conditions: '', criticalLevel: 'Low' });
      fetchPatients();
    } catch (err) {
      console.error(err);
    }
  };

  const deletePatient = async (id: string) => {
    if (window.confirm('Delete this record?')) {
      try {
        await axios.delete(`http://localhost:5000/api/patients/${id}`);
        fetchPatients();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.conditions.some((c: string) => c.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Patient Directory</h1>
          <p className="text-slate-400 mt-1 font-medium">Manage clinical intake and monitor critical levels.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              className="bg-slate-900/50 border border-slate-800 text-white pl-12 pr-4 py-3 rounded-2xl w-64 focus:ring-2 focus:ring-blue-600 outline-none transition-all placeholder:text-slate-600"
              placeholder="Search patients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {(user?.role === 'Staff' || user?.role === 'Doctor') && (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-blue-900/40"
            >
              <Plus size={20} /> Add Patient
            </button>
          )}
        </div>
      </header>

      <div className="glass-card rounded-[40px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/5">
                <th className="p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Patient Details</th>
                <th className="p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Status</th>
                <th className="p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Conditions</th>
                <th className="p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((p) => (
                <tr key={p._id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400">
                        <User size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-white text-lg">{p.name}</p>
                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{p.gender} • {p.age} Yrs</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center w-max gap-2 border ${
                      p.criticalLevel === 'High' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                      p.criticalLevel === 'Medium' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                      'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                    }`}>
                      {p.criticalLevel === 'High' && <AlertTriangle size={12} />}
                      {p.criticalLevel} Priority
                    </span>
                  </td>
                  <td className="p-6">
                    <div className="flex flex-wrap gap-2">
                      {p.conditions.map((c: string) => (
                        <span key={c} className="bg-slate-800 text-slate-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-white/5">
                          {c}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => deletePatient(p._id)}
                        className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-[40px] w-full max-w-2xl overflow-hidden shadow-2xl"
            >
              <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/5">
                <h2 className="text-2xl font-display font-bold text-white tracking-tight">Clinical Intake enrollment</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 grid grid-cols-2 gap-6">
                <div className="col-span-2 space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Patient Full Name</label>
                  <input required
                    className="w-full bg-slate-950 border border-slate-800 text-white px-5 py-3.5 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                    value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Age</label>
                  <input type="number" required
                    className="w-full bg-slate-950 border border-slate-800 text-white px-5 py-3.5 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                    value={formData.age} onChange={(e) => setFormData({...formData, age: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Gender</label>
                  <select
                    className="w-full bg-slate-950 border border-slate-800 text-white px-5 py-3.5 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all appearance-none"
                    value={formData.gender} onChange={(e) => setFormData({...formData, gender: e.target.value})}
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Priority Tracking</label>
                  <select
                    className="w-full bg-slate-950 border border-slate-800 text-white px-5 py-3.5 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all appearance-none"
                    value={formData.criticalLevel} onChange={(e) => setFormData({...formData, criticalLevel: e.target.value})}
                  >
                    <option value="Low">Low - Stable</option>
                    <option value="Medium">Medium - Monitored</option>
                    <option value="High">High - Critical</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Contact Intelligence</label>
                  <input required
                    className="w-full bg-slate-950 border border-slate-800 text-white px-5 py-3.5 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                    value={formData.contact} onChange={(e) => setFormData({...formData, contact: e.target.value})}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Medical Conditions (comma separated)</label>
                  <input required
                    className="w-full bg-slate-950 border border-slate-800 text-white px-5 py-3.5 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                    placeholder="Asthma, Hypertension..."
                    value={formData.conditions} onChange={(e) => setFormData({...formData, conditions: e.target.value})}
                  />
                </div>
                <div className="col-span-2 pt-4">
                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-2xl font-bold transition-all shadow-xl shadow-blue-900/40">
                    Register Clinical Asset
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Patients;
