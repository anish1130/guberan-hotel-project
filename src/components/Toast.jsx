import React, { useEffect } from 'react';
import { CheckCircle2, X, PhoneCall } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose, duration = 6000 }) {
  useEffect(() => {
    if (!duration) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full animate-slide-up px-4 sm:px-0 pointer-events-auto">
      <div className="bg-navy-950 text-white border border-gold-500/40 rounded-xl shadow-2xl p-4 sm:p-5 flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center flex-shrink-0 mt-0.5">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="font-serif text-base font-semibold text-gold-200">
            Enquiry Received
          </h4>
          <p className="text-sm text-gray-300 mt-1 leading-relaxed">
            {message || "Thank you! Your enquiry has been received."}
          </p>
          <div className="mt-2 text-xs text-gold-300/80 flex items-center gap-1.5">
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Thennarasu / Hotel Front Desk will reach out to you shortly.</span>
          </div>
        </div>

        <button
          onClick={onClose}
          aria-label="Close notification"
          className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
