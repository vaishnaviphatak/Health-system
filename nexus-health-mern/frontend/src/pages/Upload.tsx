import React, { useState } from 'react';
import { Upload as UploadIcon, File, X, CheckCircle2, CloudUpload } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Upload: React.FC = () => {
  const [files, setFiles] = useState<any[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleUpload = (e: any) => {
    const newFiles = Array.from(e.target.files).map(file => ({
      name: (file as File).name,
      size: Math.round((file as File).size / 1024) + ' KB',
      status: 'Uploading'
    }));
    setFiles([...newFiles, ...files]);
    
    // Simulate upload
    setTimeout(() => {
      setFiles(prev => prev.map(f => ({ ...f, status: 'Completed' })));
    }, 2000);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header>
        <h1 className="text-3xl font-display font-bold text-white tracking-tight">Secure File Vault</h1>
        <p className="text-slate-400 mt-1 font-medium">Store medical documents, scans and imaging with AES-256 encryption.</p>
      </header>

      <div 
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        className={`glass-card rounded-[40px] p-20 border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center text-center ${isDragging ? 'border-blue-500 bg-blue-500/5' : 'border-slate-800'}`}
      >
        <div className="w-20 h-20 rounded-3xl bg-blue-600/10 flex items-center justify-center text-blue-500 mb-6">
           <CloudUpload size={40} />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Drop Clinical Assets</h3>
        <p className="text-slate-500 font-medium mb-8 max-w-xs mx-auto">Upload DICOM, PDF, or JPG records directly to the patient's vault.</p>
        <label className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold transition-all cursor-pointer shadow-xl shadow-blue-900/40">
           Browse Local Files
           <input type="file" multiple className="hidden" onChange={handleUpload} />
        </label>
      </div>

      <div className="glass-card rounded-[32px] p-8">
         <h3 className="text-lg font-bold text-white mb-6">Recent Uploads</h3>
         <div className="space-y-4">
            {files.map((file, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-800/30 rounded-2xl border border-slate-700/50">
                 <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-slate-800 text-slate-400">
                       <File size={20} />
                    </div>
                    <div>
                       <p className="text-sm font-bold text-white">{file.name}</p>
                       <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{file.size}</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    {file.status === 'Uploading' ? (
                      <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <CheckCircle2 size={20} className="text-emerald-500" />
                    )}
                    <button className="text-slate-500 hover:text-red-400"><X size={18} /></button>
                 </div>
              </div>
            ))}
            {files.length === 0 && <p className="text-slate-600 italic text-center py-10">No files uploaded recently.</p>}
         </div>
      </div>
    </div>
  );
};

export default Upload;
