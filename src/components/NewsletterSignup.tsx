import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { ActionResultModal } from './ActionResultModal';

export const NewsletterSignup: React.FC = () => {
  const [email, setEmail] = useState('');
  const [lastSubscribedEmail, setLastSubscribedEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error'>('idle');
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      return;
    }

    const submittedEmail = email.trim();
    setLastSubscribedEmail(submittedEmail);
    setIsSuccessModalOpen(true);
    setStatus('idle');
    setEmail('');
  };

  return (
    <>
      <div className="bg-[#111625] p-6 rounded-2xl border border-gray-800">
        <h3 className="font-mono text-sm font-bold text-white uppercase tracking-widest mb-2">Join the Ecosystem</h3>
        <p className="text-[11px] text-gray-400 mb-4 font-mono">Receive architectural insights and template updates.</p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <div className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === 'error') setStatus('idle');
              }}
              placeholder="archetype@domain.xyz"
              className={`flex-grow bg-[#090D1A] border rounded-lg px-3 py-2 text-xs font-mono text-slate-300 focus:outline-none transition-colors ${
                status === 'error' ? 'border-red-500' : 'border-gray-800 focus:border-blue-500'
              }`}
              required
            />
            <button 
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/20"
              title="Subscribe to updates"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
          {status === 'error' && (
            <p className="text-[10px] text-red-500 font-mono">Please enter a valid email address.</p>
          )}
        </form>
      </div>

      {/* Portal Feedback Modal */}
      <ActionResultModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        type="success"
        title="Subscription Confirmed"
        message="Your signal address has been securely added to the sovereign notification matrix."
        submessage="You will receive periodic architectural papers, template updates, and institutional telemetry."
        actionText="Done"
        details={[
          { label: 'Signal Node', value: lastSubscribedEmail },
          { label: 'Dispatch Tier', value: 'Sovereign Digest (Monthly)' },
          { label: 'Status', value: 'Active / Verified' }
        ]}
      />
    </>
  );
};

export default NewsletterSignup;
