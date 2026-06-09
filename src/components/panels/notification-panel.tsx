'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCircle2, X, FileText, TrendingUp, AlertTriangle } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import { getCaretaker } from '@/lib/utils';

interface NotificationItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  body: string;
  time: string;
  isNew: boolean;
}

export function NotificationPanel() {
  const showNotifications = useAppStore((s) => s.showNotifications);
  const closeNotifications = useAppStore((s) => s.closeNotifications);
  const setActiveScreen = useAppStore((s) => s.setActiveScreen);
  const activeCaretaker = useAppStore((s) => s.activeCaretaker);
  const caretaker = getCaretaker(activeCaretaker);

  const notifications: NotificationItem[] = [
    {
      id: 'n1',
      icon: <FileText size={16} style={{ color: 'var(--color-brand-accent)' }} />,
      title: 'Weekly Digest Ready',
      body: `Your coaching digest for June 2–8 has ${caretaker?.totalReviewsThisWeek ?? 0} new reviews to review.`,
      time: '2 hours ago',
      isNew: true,
    },
    {
      id: 'n2',
      icon: <TrendingUp size={16} style={{ color: 'var(--color-wins-green)' }} />,
      title: `${caretaker?.winsCount ?? 0} Wins This Week`,
      body: 'Guests mentioned your effort — tap to see what they said.',
      time: '2 hours ago',
      isNew: true,
    },
    ...(caretaker && caretaker.fixCount > 0
      ? [{
          id: 'n3',
          icon: <AlertTriangle size={16} style={{ color: '#B8781A' }} />,
          title: 'Action Items Waiting',
          body: `You have ${caretaker.fixCount} item${caretaker.fixCount > 1 ? 's' : ''} that need your attention this week.`,
          time: '2 hours ago',
          isNew: true,
        }]
      : []),
    {
      id: 'n4',
      icon: <CheckCircle2 size={16} style={{ color: 'var(--color-text-tertiary)' }} />,
      title: 'Last Week Reviewed',
      body: 'Your May 26 – June 1 digest was marked as read.',
      time: '1 week ago',
      isNew: false,
    },
  ];

  return (
    <AnimatePresence>
      {showNotifications && (
        <>
          {/* overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="sheet-overlay"
            onClick={closeNotifications}
          />

          {/* panel */}
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              maxHeight: '75%',
              backgroundColor: 'var(--color-bg-primary)',
              borderBottomLeftRadius: '24px',
              borderBottomRightRadius: '24px',
              overflowY: 'auto',
              zIndex: 51,
              boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
              scrollbarWidth: 'none',
            }}
          >
            {/* header */}
            <div
              className="flex items-center justify-between"
              style={{
                padding: '16px var(--spacing-screen-h) 12px',
                borderBottom: '1px solid var(--color-divider)',
              }}
            >
              <h3
                style={{
                  fontSize: '17px',
                  fontWeight: 600,
                  color: 'var(--color-text-primary)',
                  margin: 0,
                }}
              >
                Notifications
              </h3>
              <button
                onClick={closeNotifications}
                className="flex items-center justify-center cursor-pointer"
                style={{
                  background: 'var(--color-bg-tertiary)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                }}
              >
                <X size={16} style={{ color: 'var(--color-text-secondary)' }} />
              </button>
            </div>

            {/* notification list */}
            <div style={{ padding: '8px 0 24px' }}>
              {notifications.map((notif) => (
                <button
                  key={notif.id}
                  onClick={() => {
                    closeNotifications();
                    if (notif.id === 'n1') setActiveScreen('digest');
                    if (notif.id === 'n2') setActiveScreen('wins');
                    if (notif.id === 'n3') setActiveScreen('digest');
                  }}
                  className="w-full text-left cursor-pointer flex items-start gap-3"
                  style={{
                    padding: '14px var(--spacing-screen-h)',
                    background: notif.isNew
                      ? 'var(--color-brand-accent-light)'
                      : 'transparent',
                    border: 'none',
                    borderBottom: '1px solid var(--color-divider)',
                    transition: 'background-color 0.15s ease',
                  }}
                >
                  <div
                    className="flex items-center justify-center shrink-0"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: notif.isNew
                        ? 'rgba(200, 169, 110, 0.2)'
                        : 'var(--color-bg-tertiary)',
                      marginTop: '2px',
                    }}
                  >
                    {notif.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p
                        style={{
                          fontSize: '14px',
                          fontWeight: notif.isNew ? 600 : 400,
                          color: 'var(--color-text-primary)',
                          margin: 0,
                        }}
                      >
                        {notif.title}
                      </p>
                      {notif.isNew && (
                        <span
                          style={{
                            width: '7px',
                            height: '7px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--color-brand-accent)',
                            display: 'inline-block',
                            flexShrink: 0,
                          }}
                        />
                      )}
                    </div>
                    <p
                      style={{
                        fontSize: '13px',
                        color: 'var(--color-text-secondary)',
                        margin: '2px 0 0',
                        lineHeight: '1.4',
                      }}
                    >
                      {notif.body}
                    </p>
                    <p
                      style={{
                        fontSize: '11px',
                        color: 'var(--color-text-tertiary)',
                        margin: '4px 0 0',
                      }}
                    >
                      {notif.time}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
