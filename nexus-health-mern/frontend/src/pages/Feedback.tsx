import React, { useState } from 'react';
import { Star, Send, MessageSquare, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Feedback: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center space-y-6">
           <div className="w-24 h-24 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 size={48} />
           </div>
           <div className="space-y-2">
              <h2 className="text-3xl font-display font-bold text-white">Feedback Received</h2>
              <p className="text-slate-400 font-medium">Thank you for helping us improve our clinical standards.</p>
           </div>
           <button onClick={() => setSubmitted(false)} className="bg-slate-800 text-white px-8 py-3 rounded-2xl font-bold hover:bg-slate-700 transition-all">
              Send Another
           </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold text-white tracking-tight">Clinical Feedback</h1>
        <p className="text-slate-400 mt-1 font-medium">Share your experience with Dr. Sterling and the care team.</p>
      </header>

      <div className="glass-card rounded-[40px] p-12">
        <form onSubmit={handleSubmit} className="space-y-10">
           <div className="space-y-4">
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest text-center">Rate Your Experience</p>
              <div className="flex justify-center gap-4">
                 {[1, 2, 3, 4, 5].map((star) => (
                   <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                    onClick={() => setRating(star)}
                    className="transition-all transform hover:scale-125 focus:outline-none"
                   >
                     <Star 
                      size={48} 
                      className={`${(hover || rating) >= star ? 'fill-blue-500 text-blue-500' : 'text-slate-700'}`} 
                      strokeWidth={1.5}
                     />
                   </button>
                 ))}
              </div>
           </div>

           <div className="space-y-4">
              <label className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                 <MessageSquare size={16} /> Additional Comments
              </label>
              <textarea 
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="How could we make your visit better?"
                className="w-full bg-slate-800/50 border border-slate-700 text-white p-6 rounded-[24px] focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all h-40 resize-none font-medium"
              />
           </div>

           <button 
            type="submit" 
            disabled={!rating}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-5 rounded-[24px] font-bold transition-all shadow-xl shadow-blue-900/40 flex items-center justify-center gap-3"
           >
             <Send size={20} /> Submit Intelligence Data
           </button>
        </form>
      </div>
    </div>
  );
};

export default Feedback;
