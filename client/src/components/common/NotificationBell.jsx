import { useState, useRef, useEffect } from 'react';
import { BellIcon } from '@heroicons/react/24/outline';
import { useSocket } from '../../context/SocketContext';
import { timeAgo } from '../../utils/formatCurrency';
import api from '../../services/api';

/**
 * Notification bell with badge count and dropdown.
 */
const NotificationBell = () => {
  const { notifications, unreadCount, setUnreadCount } = useSocket();
  const [open, setOpen] = useState(false);
  const [allNotifications, setAllNotifications] = useState([]);
  const ref = useRef(null);

  useEffect(() => {
    setAllNotifications(notifications);
  }, [notifications]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOpen = async () => {
    setOpen(!open);
    if (!open && unreadCount > 0) {
      try {
        await api.put('/users/notifications/read');
        setUnreadCount(0);
      } catch (err) {
        console.error('[AutoTrust] Mark notifications read error:', err);
      }
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        id="notification-bell"
        onClick={handleOpen}
        className="relative p-2 rounded-xl hover:bg-gray-100 transition"
      >
        <BellIcon className="w-6 h-6 text-gray-600" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-pulse">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-fade-in">
          <div className="px-4 py-3 border-b border-gray-100">
            <h4 className="font-semibold text-gray-900 text-sm">Notifications</h4>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {allNotifications.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-gray-500">
                No notifications yet
              </div>
            ) : (
              allNotifications.slice(0, 10).map((n, i) => (
                <div key={i} className="px-4 py-3 hover:bg-gray-50 border-b border-gray-50 last:border-0">
                  <p className="text-sm font-medium text-gray-800">{n.title || n.type}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{n.message}</p>
                  <p className="text-[10px] text-gray-400 mt-1">{timeAgo(n.createdAt)}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
