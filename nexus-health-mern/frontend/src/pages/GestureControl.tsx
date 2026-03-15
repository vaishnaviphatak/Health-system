import React, { useState, useEffect, useRef } from 'react';
import { Hand, Camera, Zap, MousePointer2, Settings, Info, Loader2, Gauge, Activity, ShieldCheck, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GestureControl: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [detectedGesture, setDetectedGesture] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraError, setCameraError] = useState(false);

  const gestures = [
    { name: "Swipe Left", action: "Previous View" },
    { name: "Swipe Right", action: "Next View" },
    { name: "Pinch", action: "Zoom Detail" },
    { name: "Closed Fist", action: "Mute System" },
  ];

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsActive(true);
        setCameraError(false);
      }
    } catch (err) {
      console.error("Camera access denied", err);
      setCameraError(true);
      setIsActive(true); // Still show the UI in simulation mode
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject as MediaStream;
    stream?.getTracks().forEach(track => track.stop());
    setIsActive(false);
  };

  // Simulation of gesture detection
  useEffect(() => {
    let interval: any;
    if (isActive) {
      interval = setInterval(() => {
        const randomGesture = gestures[Math.floor(Math.random() * gestures.length)];
        setDetectedGesture(randomGesture.name);
        setTimeout(() => setDetectedGesture(null), 1500);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Gesture Control</h1>
          <p className="text-slate-400 mt-1 font-medium">Contactless interface system for sterile operating environments.</p>
        </div>
        <div className="flex items-center gap-4 bg-slate-900/50 p-2 pl-6 rounded-3xl border border-slate-800">
           <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-600'}`} />
           <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">System {isActive ? 'Active' : 'Standby'}</span>
           <button 
            onClick={isActive ? stopCamera : startCamera}
            className={`px-6 py-2 rounded-2xl text-xs font-bold transition-all ${isActive ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20' : 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-900/40'}`}
           >
             {isActive ? 'Terminate Optic Link' : 'Engage Neural Link'}
           </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <div className="glass-card rounded-[40px] aspect-video relative overflow-hidden bg-slate-950 flex items-center justify-center">
            {/* HUD Overlay */}
            <div className="absolute inset-0 pointer-events-none z-20 p-10 flex flex-col justify-between">
               <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <div className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-3 py-1 rounded-full w-max flex items-center gap-2 border border-emerald-500/30">
                       <Activity size={12} /> RECON_V4_LIVE
                    </div>
                    <div className="font-mono text-[10px] text-white/20 space-y-1">
                       <p>SENS_DEPTH: 0.124m</p>
                       <p>FOCUS_LOCK: TRUE</p>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center text-white/40">
                    <ShieldCheck size={20} />
                  </div>
               </div>

               <AnimatePresence>
                  {detectedGesture && (
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 1.2, opacity: 0 }}
                      className="self-center bg-blue-600/90 backdrop-blur-xl px-12 py-5 rounded-[32px] shadow-[0_0_50px_rgba(37,99,235,0.4)] border border-blue-400/30"
                    >
                      <p className="text-[10px] font-bold text-blue-200 uppercase tracking-[0.3em] text-center mb-1">Gesture Identified</p>
                      <h3 className="text-3xl font-display font-bold text-white text-center">{detectedGesture}</h3>
                    </motion.div>
                  )}
               </AnimatePresence>

               <div className="flex justify-between items-end">
                  <div className="font-mono text-[10px] text-white/20">
                     <p>PROCESS_LATENCY: 12ms</p>
                     <p>AI_MODEL: MEDIAPIPE_H_V2</p>
                  </div>
                  <div className="text-right">
                     <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Confidence Metrics</p>
                     <p className="text-2xl font-display font-bold text-white">98.4<span className="text-xs opacity-50 ml-1">%</span></p>
                  </div>
               </div>
            </div>

            {/* Video Background or Placeholder */}
            {isActive ? (
              cameraError ? (
                <div className="text-center space-y-4">
                  <Camera size={48} className="text-slate-800 mx-auto" />
                  <p className="text-slate-500 font-medium italic">Simulating optics (Camera API unavailable)</p>
                </div>
              ) : (
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover opacity-40 grayscale contrast-125" />
              )
            ) : (
              <div className="text-center space-y-6">
                 <div className="w-24 h-24 rounded-[32px] bg-slate-900 flex items-center justify-center mx-auto shadow-inner border border-slate-800">
                    <Hand size={40} className="text-slate-700" />
                 </div>
                 <div className="space-y-1">
                    <h3 className="text-xl font-bold text-slate-500 uppercase tracking-widest">Optic Sensors Offline</h3>
                    <p className="text-sm text-slate-600 font-medium">Initialize vision engine to begin gesture detection.</p>
                 </div>
              </div>
            )}

            {/* Scanning Grid Line */}
            {isActive && (
              <motion.div 
                animate={{ top: ['0%', '100%', '0%'] }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="absolute left-0 right-0 h-px bg-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.5)] z-10"
              />
            )}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
           <div className="glass-card rounded-[32px] p-8">
              <h3 className="text-xl font-bold text-white mb-6">Interaction Dictionary</h3>
              <div className="space-y-2">
                 {gestures.map((g) => (
                   <div key={g.name} className={`flex items-center justify-between p-4 rounded-2xl transition-all border ${detectedGesture === g.name ? 'bg-blue-600/20 border-blue-500/50' : 'bg-slate-800/30 border-transparent hover:bg-slate-800/50'}`}>
                      <div className="flex items-center gap-4">
                         <div className={`p-2 rounded-xl ${detectedGesture === g.name ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-500'}`}>
                            <MousePointer2 size={18} />
                         </div>
                         <div>
                            <p className="text-sm font-bold text-white">{g.name}</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{g.action}</p>
                         </div>
                      </div>
                      {detectedGesture === g.name && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 rounded-full bg-blue-500" />
                      )}
                   </div>
                 ))}
              </div>
           </div>

           <div className="glass-card rounded-[32px] p-8 bg-indigo-600/10 border-indigo-500/20">
              <Cpu className="text-indigo-500 mb-4" size={32} />
              <h3 className="text-xl font-bold text-white mb-2">Neural Hub</h3>
              <p className="text-sm text-slate-400 font-medium leading-relaxed">
                Using deep-learning temporal models to distinguish between clinical movement and intentional commands.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default GestureControl;
