import React, { useState } from 'react';
import { FileText, Download, Eye, Clock, FilePlus, Search } from 'lucide-react';

const Reports: React.FC = () => {
  const [reports] = useState([
    { id: 1, patient: 'John Doe', type: 'Blood Analysis', date: '2026-03-12', status: 'Final' },
    { id: 2, patient: 'Jane Smith', type: 'X-Ray Chest', date: '2026-03-14', status: 'Draft' },
    { id: 3, patient: 'Robert Brown', type: 'MRI Brain', date: '2026-03-15', status: 'Final' },
  ]);

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Medical Reports</h1>
          <p className="text-slate-400 mt-1 font-medium">Generate and manage digital medical reports.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-blue-900/40">
          <FilePlus size={20} /> New Report
        </button>
      </header>

      <div className="glass-card rounded-[32px] p-8">
        <div className="space-y-4">
          {reports.map((report) => (
            <div key={report.id} className="flex items-center justify-between p-6 bg-slate-800/30 rounded-2xl border border-slate-700/50 hover:bg-slate-800/50 transition-all group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <FileText size={24} />
                </div>
                <div>
                  <p className="font-bold text-white">{report.type}</p>
                  <p className="text-xs text-slate-500 font-medium">Patient: {report.patient} • {report.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${report.status === 'Final' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                  {report.status}
                </span>
                <div className="flex gap-2">
                  <button className="p-2 text-slate-500 hover:text-white transition-colors"><Eye size={18} /></button>
                  <button className="p-2 text-slate-500 hover:text-blue-400 transition-colors"><Download size={18} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;
