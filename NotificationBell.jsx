import { useEffect, useState } from 'react';
import { addNotification, getNotifications, setNotifications } from '../utils/storage';

function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications, setLocalNotifications] = useState(getNotifications());

  useEffect(() => {
    const syncNotifications = () => setLocalNotifications(getNotifications());
    window.addEventListener('storage', syncNotifications);
    return () => window.removeEventListener('storage', syncNotifications);
  }, []);

  const unreadCount = notifications.filter((item) => !item.read).length;

  const markAllAsRead = () => {
    const nextNotifications = notifications.map((item) => ({ ...item, read: true }));
    setNotifications(nextNotifications);
    setLocalNotifications(nextNotifications);
  };

  const handleToggle = () => {
    const nextOpen = !open;
    setOpen(nextOpen);

    if (nextOpen) {
      markAllAsRead();
    }
  };

  const handleSampleAlert = () => {
    const nextNotifications = addNotification('Sample bank alert: your account is active.', 'info');
    setLocalNotifications(nextNotifications);
  };

  return (
    <div className="notification-wrap">
      <button className="icon-button" type="button" onClick={handleToggle} aria-label="Notifications">
        <span role="img" aria-hidden="true">🔔</span>
        {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
      </button>

      <button className="sr-only-button" type="button" onClick={handleSampleAlert}>
        Add alert
      </button>

      {open && (
        <div className="notification-panel">
          <h4>Notifications</h4>
          {notifications.length === 0 ? (
            <p>No alerts yet.</p>
          ) : (
            <ul>
              {notifications.slice(0, 5).map((item) => (
                <li key={item.id} className={item.read ? 'read' : ''}>
                  <strong>{item.type.toUpperCase()}</strong>
                  <span>{item.message}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
