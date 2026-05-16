import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import { Send, Mail } from 'lucide-react';

export default function Requests() {
  const { currentUser } = useAuth();
  
  const [formData, setFormData] = useState({
    senderEmail: currentUser?.email || '',
    receiverEmail: '',
    subject: 'Collaboration Request via SkillSync',
    message: `Hi,\n\nI found your profile on SkillSync and I would love to collaborate with you.\n\nLet me know if you are interested!\n\nBest,\n${currentUser?.name || 'SkillSync User'}`
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSend = (e) => {
    e.preventDefault();
    
    // Construct the email body
    const bodyText = `From: ${formData.senderEmail}\n\n${formData.message}`;
    
    // Explicitly open browser Gmail
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(formData.receiverEmail)}&su=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(bodyText)}`;
    
    // Open in a new tab
    window.open(gmailUrl, '_blank');
  };

  return (
    <div className="animate-fade-in max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">
          Send <span className="text-gradient">Request</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Send a direct collaboration request to anyone via your email client.
        </p>
      </div>

      <GlassCard className="p-8 border-t-4 border-t-primary-500 shadow-xl">
        <form onSubmit={handleSend} className="space-y-6">
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Your Email (Sender)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="email"
                  name="senderEmail"
                  required
                  value={formData.senderEmail}
                  onChange={handleChange}
                  className="pl-10 w-full bg-white dark:bg-dark-900/50 border border-slate-300 dark:border-dark-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white transition-shadow"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Recipient Email (Receiver)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="email"
                  name="receiverEmail"
                  required
                  value={formData.receiverEmail}
                  onChange={handleChange}
                  className="pl-10 w-full bg-white dark:bg-dark-900/50 border border-slate-300 dark:border-dark-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white transition-shadow"
                  placeholder="student@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="w-full bg-white dark:bg-dark-900/50 border border-slate-300 dark:border-dark-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white transition-shadow"
                placeholder="Subject of your request"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={6}
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-white dark:bg-dark-900/50 border border-slate-300 dark:border-dark-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white transition-shadow resize-none"
                placeholder="Write your collaboration request here..."
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-dark-800">
            <Button type="submit" variant="primary" className="w-full py-3 text-lg font-medium shadow-primary-500/25 flex items-center justify-center gap-2">
              <Send className="w-5 h-5" />
              Send Request via Gmail
            </Button>
            <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-3">
              This will open your default email client (like Gmail) to send the message securely.
            </p>
          </div>
        </form>
      </GlassCard>
    </div>
  );
}
