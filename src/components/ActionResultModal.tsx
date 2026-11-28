import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export interface ActionResultDetail {
  label: string;
  value: string;
}

export interface ActionResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  type?: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
  submessage?: string;
  actionText?: string;
  onAction?: () => void;
  secondaryActionText?: string;
  onSecondaryAction?: () => void;
  details?: ActionResultDetail[];
}

export const ActionResultModal: React.FC<ActionResultModalProps> = ({
  isOpen,
  onClose,
  type = 'success',
  title,
  message,
  submessage,
  actionText = 'Acknowledge & Continue',
  onAction,
  secondaryActionText,
  onSecondaryAction,
  details = []
}) => {
  // Dismiss on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  const getThemeConfig = () => {
    switch (type) {
      case 'error':
        return {
          icon: <AlertCircle className="w-8 h-8 text-rose-400" />,
          accentBorder: 'border-rose-500/30',
          accentBg: 'bg-rose-500/10',
          glow: 'rgba(244, 63, 94, 0.15)',
          badgeColor: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
          badgeText: '// PROTOCOL_ERROR',
          buttonBg: 'bg-rose-600 hover:bg-rose-500 text-white'
        };
      case 'warning':
        return {
          icon: <AlertTriangle className="w-8 h-8 text-amber-400" />,
          accentBorder: 'border-amber-500/30',
          accentBg: 'bg-amber-500/10',
          glow: 'rgba(245, 158, 11, 0.15)',
          badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
          badgeText: '// TRANSIT_WARNING',
          buttonBg: 'bg-amber-600 hover:bg-amber-500 text-white'
        };
      case 'info':
        return {
          icon: <Info className="w-8 h-8 text-blue-400" />,
          accentBorder: 'border-blue-500/30',
          accentBg: 'bg-blue-500/10',
          glow: 'rgba(59, 130, 246, 0.15)',
          badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
          badgeText: '// SYSTEM_DISPATCH',
          buttonBg: 'bg-blue-600 hover:bg-blue-500 text-white'
        };
      case 'success':
      default:
        return {
          icon: <CheckCircle2 className="w-8 h-8 text-emerald-400 animate-pulse" />,
          accentBorder: 'border-emerald-500/30',
          accentBg: 'bg-emerald-500/10',
          glow: 'rgba(16, 185, 129, 0.15)',
          badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
          badgeText: '// TELEMETRY_SUCCESS',
          buttonBg: 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20'
        };
    }
  };

  const theme = getThemeConfig();

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="action-result-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ type: 'spring', damping: 25, stiffness: 320 }}
            className={`relative w-full max-w-lg bg-[#090D1A] border ${theme.accentBorder} rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden font-sans`}
            style={{ boxShadow: `0 0 50px ${theme.glow}` }}
          >
            {/* Ambient Background Grid Effect */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-white/[0.04] via-transparent to-transparent pointer-events-none" />

            {/* Header Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-xl border border-slate-800 bg-[#111625] text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Content Body */}
            <div className="flex flex-col items-center text-center space-y-5 relative z-10 pt-2">
              {/* Icon Container */}
              <div className={`w-16 h-16 rounded-2xl ${theme.accentBg} border ${theme.accentBorder} flex items-center justify-center shadow-inner`}>
                {theme.icon}
              </div>

              {/* Status Badge */}
              <span className={`text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full border ${theme.badgeColor}`}>
                {theme.badgeText}
              </span>

              {/* Title & Message */}
              <div className="space-y-2 max-w-md">
                <h3 id="action-result-title" className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {message}
                </p>
                {submessage && (
                  <p className="text-[11px] text-slate-500 font-mono">
                    {submessage}
                  </p>
                )}
              </div>

              {/* Metadata Details Grid */}
              {details.length > 0 && (
                <div className="w-full bg-[#111625]/90 border border-slate-800/80 rounded-2xl p-4 text-left space-y-2 mt-2">
                  {details.map((detail, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs font-mono border-b border-slate-800/40 last:border-b-0 pb-1.5 last:pb-0">
                      <span className="text-slate-500 uppercase tracking-wider text-[10px]">{detail.label}</span>
                      <span className="text-slate-200 font-semibold truncate max-w-[200px]">{detail.value}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="w-full pt-4 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (onAction) onAction();
                    onClose();
                  }}
                  className={`flex-1 py-3.5 px-6 rounded-xl font-mono text-xs uppercase tracking-widest font-bold transition-all duration-200 ${theme.buttonBg}`}
                >
                  {actionText}
                </button>

                {secondaryActionText && (
                  <button
                    type="button"
                    onClick={() => {
                      if (onSecondaryAction) onSecondaryAction();
                    }}
                    className="py-3.5 px-6 rounded-xl border border-slate-800 bg-[#111625] hover:bg-slate-800 text-slate-300 font-mono text-xs uppercase tracking-widest font-semibold transition-all duration-200"
                  >
                    {secondaryActionText}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ActionResultModal;
