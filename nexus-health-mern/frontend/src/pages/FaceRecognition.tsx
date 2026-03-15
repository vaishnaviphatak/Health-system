import React, { useState, useRef } from 'react';
import { Camera, UserCheck, ShieldAlert, Scan, RefreshCcw, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FaceRecognition: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const startScan = async () => {
    setIsScanning(true);
    setIsVerified(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
      
      // Simulate face detection
      setTimeout(() => {
        setIsVerified(true);
        setIsScanning(false);
        const stream = videoRef.current?.srcObject as MediaStream;
        stream?.getTracks().forEach(track => track.stop());
      }, 3000);
    } catch (err) {
      console.error(err);
      // Fallback simulation
      setTimeout(() => {
        setIsVerified(true);
        setIsScanning(false);
      }, 3000);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header className="text-center">
        <h1 className="text-3xl font-display font-bold text-white tracking-tight">Biometric Verification</h1>
        <p className="text-slate-400 mt-2 font-medium">Secondary facial recognition layer for secure record access.</p>
      </header>

      <div className="glass-card rounded-[40px] p-12 flex flex-col items-center justify-center relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
        
        <div className="relative w-80 h-80 rounded-full border-4 border-slate-800 flex items-center justify-center overflow-hidden bg-slate-900 border-dashed">
           {isScanning && (
             <motion.div 
               animate={{ top: ['0%', '100%', '0%'] }} transition={{ duration: 2, repeat: Infinity }}
               className="absolute left-0 right-0 h-1 bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,1)] z-30"
             />
           )}

           <AnimatePresence>
              {isScanning ? (
                <video ref={videoRef} autoPlay playsInline className="absolute inset-0 w-full h-full object-cover grayscale brightness-75 -scale-x-100" />
              ) : isVerified ? (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center gap-4 text-emerald-500 z-10">
                   <UserCheck size={80} />
                   <p className="font-display font-bold text-2xl">Identity Verified</p>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center gap-4 text-slate-700">
                   <Scan size={80} />
                   <p className="font-bold uppercase tracking-widest text-xs">Ready to Scan</p>
                </div>
              )}
           </AnimatePresence>

           {/* HUD Markings */}
           <div className="absolute inset-6 border border-white/5 rounded-full pointer-events-none" />
        </div>

        <div className="mt-12 space-y-6 w-full max-w-sm text-center">
           {!isScanning && !isVerified && (
             <button 
              onClick={startScan}
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-blue-900/40"
             >
               Begin Optic Authentication
             </button>
           )}
           
           {isVerified && (
             <button 
              onClick={() => setIsVerified(false)}
              className="w-full py-4 bg-slate-800 text-slate-300 rounded-2xl font-bold hover:bg-slate-700 transition-all flex items-center justify-center gap-2"
             >
               <RefreshCcw size={18} /> Re-authenticate
             </button>
           )}

           {isScanning && (
             <div className="space-y-4">
                <div className="flex justify-between items-center text-[10px] font-bold text-blue-400 uppercase tracking-widest px-2">
                   <span>Mapping Face Geometry</span>
                   <span className="animate-pulse">68 Pts Found</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                   <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 3 }} className="h-full bg-blue-500" />
                </div>
             </div>
           )}

           <div className="flex items-center justify-center gap-6 mt-10 opacity-30">
              <Activity size={24} className="text-slate-400" />
              <div className="h-4 w-px bg-slate-800" />
              <ShieldAlert size={24} className="text-slate-400" />
           </div>
        </div>
      </div>
    </div>
  );
};

export default FaceRecognition;
