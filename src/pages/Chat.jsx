import React, { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import { Send, Search, User, MoreVertical } from 'lucide-react';

export default function Chat() {
  const [message, setMessage] = useState('');
  
  // Mock data for the demonstration
  const conversations = [
    { id: 1, name: 'Alice Johnson', lastMessage: 'Sure, I can help with React!', time: '10:30 AM', active: true, unread: 0 },
    { id: 2, name: 'Bob Smith', lastMessage: 'Thanks for the Python script.', time: 'Yesterday', active: false, unread: 2 },
    { id: 3, name: 'Charlie Davis', lastMessage: 'Are we still on for the hackathon?', time: 'Tue', active: false, unread: 0 }
  ];

  const currentMessages = [
    { id: 1, text: 'Hi Alice! I saw you know React well.', sender: 'me', time: '10:15 AM' },
    { id: 2, text: 'Hey there! Yes, Ive been working with it for a while.', sender: 'them', time: '10:20 AM' },
    { id: 3, text: 'Could you help me understand Context API? I can teach you Figma basics in return.', sender: 'me', time: '10:22 AM' },
    { id: 4, text: 'Sure, I can help with React! That sounds like a great exchange.', sender: 'them', time: '10:30 AM' }
  ];

  const handleSend = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setMessage('');
    // In a real app, this would send via a dbService
  };

  return (
    <div className="animate-fade-in h-[calc(100vh-8rem)] flex flex-col max-w-6xl mx-auto">
      <div className="mb-4">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Messages
        </h1>
      </div>

      <GlassCard className="flex-1 flex overflow-hidden border border-slate-200/50 dark:border-dark-700/50 shadow-2xl">
        
        {/* Sidebar */}
        <div className="w-1/3 border-r border-slate-200/50 dark:border-dark-700/50 bg-white/30 dark:bg-dark-900/30 flex flex-col">
          <div className="p-4 border-b border-slate-200/50 dark:border-dark-700/50">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search messages..." 
                className="w-full pl-9 pr-4 py-2 bg-white/50 dark:bg-dark-800/50 border border-slate-200 dark:border-dark-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conv) => (
              <div 
                key={conv.id} 
                className={`p-4 border-b border-slate-100 dark:border-dark-800/50 cursor-pointer transition-colors ${
                  conv.active ? 'bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-white/50 dark:hover:bg-dark-800/30'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h3 className={`font-semibold ${conv.active ? 'text-primary-700 dark:text-primary-400' : 'text-slate-900 dark:text-white'}`}>
                    {conv.name}
                  </h3>
                  <span className="text-xs text-slate-500">{conv.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-500 dark:text-slate-400 truncate pr-2">
                    {conv.lastMessage}
                  </p>
                  {conv.unread > 0 && (
                    <span className="bg-primary-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {conv.unread}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-slate-50/30 dark:bg-dark-900/10">
          
          {/* Chat Header */}
          <div className="p-4 border-b border-slate-200/50 dark:border-dark-700/50 bg-white/50 dark:bg-dark-900/50 flex justify-between items-center backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900 dark:text-white">Alice Johnson</h2>
                <p className="text-xs text-green-500 font-medium">Online</p>
              </div>
            </div>
            <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-dark-800 transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {currentMessages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                <div 
                  className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                    msg.sender === 'me' 
                      ? 'bg-primary-500 text-white rounded-br-sm shadow-md shadow-primary-500/20' 
                      : 'bg-white dark:bg-dark-800 text-slate-800 dark:text-slate-200 rounded-bl-sm border border-slate-100 dark:border-dark-700 shadow-sm'
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 px-1">{msg.time}</span>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 bg-white/50 dark:bg-dark-900/50 border-t border-slate-200/50 dark:border-dark-700/50 backdrop-blur-md">
            <form onSubmit={handleSend} className="flex gap-2">
              <input 
                type="text" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..." 
                className="flex-1 bg-white dark:bg-dark-800 border border-slate-200 dark:border-dark-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-sm"
              />
              <button 
                type="submit"
                disabled={!message.trim()}
                className="bg-primary-500 text-white p-3 rounded-xl hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg shadow-primary-500/20"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
          
        </div>
      </GlassCard>
    </div>
  );
}
