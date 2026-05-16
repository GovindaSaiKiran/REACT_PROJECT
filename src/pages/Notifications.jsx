import React, { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import { Bell, UserPlus, CheckCircle, MessageSquare, Trash2 } from 'lucide-react';

export default function Notifications() {
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'request', text: 'Alice Johnson sent you a skill exchange request.', time: '10 mins ago', read: false, icon: UserPlus, color: 'text-blue-500' },
    { id: 2, type: 'accepted', text: 'Bob Smith accepted your request to learn Python.', time: '2 hours ago', read: false, icon: CheckCircle, color: 'text-green-500' },
    { id: 3, type: 'message', text: 'Charlie Davis sent you a new message.', time: '1 day ago', read: true, icon: MessageSquare, color: 'text-purple-500' }
  ]);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="animate-fade-in max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight flex items-center gap-3">
            Notifications
            {unreadCount > 0 && (
              <span className="bg-primary-500 text-white text-sm px-3 py-1 rounded-full font-bold">
                {unreadCount} New
              </span>
            )}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">Stay updated with your network activity.</p>
        </div>
        
        {unreadCount > 0 && (
          <Button variant="ghost" onClick={markAllAsRead} className="text-sm">
            Mark all as read
          </Button>
        )}
      </div>

      <div className="space-y-4">
        {notifications.length > 0 ? (
          notifications.map((notif) => {
            const Icon = notif.icon;
            return (
              <GlassCard 
                key={notif.id} 
                className={`p-4 transition-all duration-300 ${!notif.read ? 'border-l-4 border-l-primary-500 bg-primary-50/30 dark:bg-primary-900/10' : 'opacity-80'}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`mt-1 p-2 rounded-full bg-white dark:bg-dark-800 shadow-sm ${notif.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className={`text-slate-900 dark:text-white ${!notif.read ? 'font-semibold' : 'font-medium'}`}>
                      {notif.text}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{notif.time}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {!notif.read && (
                      <button 
                        onClick={() => markAsRead(notif.id)}
                        className="w-2.5 h-2.5 bg-primary-500 rounded-full"
                        title="Mark as read"
                      />
                    )}
                    <button 
                      onClick={() => deleteNotification(notif.id)}
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                      title="Delete notification"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            );
          })
        ) : (
          <GlassCard className="p-12 text-center border border-dashed border-slate-300 dark:border-dark-700">
            <div className="w-16 h-16 mx-auto bg-slate-100 dark:bg-dark-800 rounded-full flex items-center justify-center mb-4">
              <Bell className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">All caught up!</h3>
            <p className="text-slate-500 dark:text-slate-400">You don't have any new notifications.</p>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
