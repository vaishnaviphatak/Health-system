import React, { useState } from 'react';
import { Mic, StopCircle, Save, Trash2, AudioLines, FileClock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const VoicePrescribe: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [notes, setNotes] = useState<string[]>([]);

  const startRecording = () => {
    setIsRecording(true);
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition.");
      setIsRecording(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      let current = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        current += event.results[i][0].transcript;
      }
      setTranscript(current);
    };

    recognition.onerror = (event: any) => {
      console.error(event.error);
      setIsRecording(false);
    };

    (window as any).activeRecognition = recognition;
    recognition.start();
  };

  const stopRecording = () => {
    setIsRecording(false);
    if ((window as any).activeRecognition) {
      (window as any).activeRecognition.stop();
    }
  };

  const saveNote = () => {
    if (transcript.trim()) {
      setNotes([transcript, ...notes]);
      setTranscript('');
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header>
        <h1 className="text-3xl font-display font-bold text-white tracking-tight text-foreground">Voice Prescribe</h1>
        <p className="text-slate-400 mt-1 font-medium">Capture clinical notes hands-free using AI voice-to-text.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12">
          <div className="glass-card rounded-[40px] p-10 flex flex-col items-center justify-center text-center relative overflow-hidden">
             {/* Animation Rings */}
             <AnimatePresence>
                {isRecording && (
                  <>
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 2, opacity: 0.2 }} exit={{ scale: 0.8, opacity: 0 }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="absolute w-40 h-40 rounded-full bg-blue-600/30"
                    />
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1.5, opacity: 0.3 }} exit={{ scale: 0.8, opacity: 0 }}
                      transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                      className="absolute w-40 h-40 rounded-full bg-blue-600/20"
                    />
                  </>
                )}
             </AnimatePresence>

             <button 
              onClick={isRecording ? stopRecording : startRecording}
              className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl ${isRecording ? 'bg-red-500 shadow-red-900/40 rotate-90' : 'bg-blue-600 shadow-blue-900/40'}`}
             >
               {isRecording ? <StopCircle size={40} className="text-white" /> : <Mic size={40} className="text-white" />}
             </button>
             
             <div className="mt-8 space-y-2 relative z-10">
               <h3 className={`text-xl font-bold ${isRecording ? 'text-red-400 animate-pulse' : 'text-white'}`}>
                 {isRecording ? 'Listening to Clinical Input...' : 'Ready to Record'}
               </h3>
               <p className="text-slate-500 text-sm font-medium">Click the microphone to start transcribing patient notes.</p>
             </div>
          </div>
        </div>

        <div className="lg:col-span-7">
           <div className="glass-card rounded-[32px] p-8 h-full min-h-[400px] flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2 text-blue-500 font-bold px-3 py-1 bg-blue-500/10 rounded-full text-xs">
                   <AudioLines size={14} /> LIVE TRANSCRIPT
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setTranscript('')} className="p-2 text-slate-500 hover:text-red-400 transition-colors"><Trash2 size={18} /></button>
                  <button onClick={saveNote} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-500 transition-all"><Save size={16} /> Save Transcript</button>
                </div>
              </div>
              <div className="flex-1 bg-slate-950/50 rounded-2xl p-6 border border-slate-800/50">
                {transcript ? (
                  <p className="text-lg leading-relaxed text-slate-200 font-medium italic">"{transcript}"</p>
                ) : (
                  <p className="text-slate-600 italic font-medium">Your clinical session transcript will appear here in real-time...</p>
                )}
              </div>
           </div>
        </div>

        <div className="lg:col-span-5">
          <div className="glass-card rounded-[32px] p-8 h-full">
             <div className="flex items-center gap-2 mb-6">
                <FileClock className="text-amber-500" size={20} />
                <h3 className="text-lg font-bold text-white">Recent Artifacts</h3>
             </div>
             <div className="space-y-4">
                {notes.map((note, i) => (
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
                    key={i} className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50"
                  >
                    <p className="text-xs text-slate-500 font-bold mb-2 uppercase tracking-tighter">{new Date().toLocaleTimeString()}</p>
                    <p className="text-sm text-slate-300 font-medium line-clamp-3">{note}</p>
                  </motion.div>
                ))}
                {notes.length === 0 && <p className="text-slate-600 text-sm italic py-10 text-center">No saved notes yet.</p>}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoicePrescribe;
