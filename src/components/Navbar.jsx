import React, { useEffect, useState } from 'react';
import { Bell, Globe, LogIn, MessageSquareCode, TrainFront, ChevronDown, Menu, X } from 'lucide-react';

export default function Navbar({ activeNav, onSelectNav, alertCount, onOpenAuth, onOpenDisha }) {
  const [now, setNow] = useState(new Date());
  const [lang, setLang] = useState('IN | EN');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = now
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    .replace(/ /g, '-')
    .toUpperCase();
  const formattedTime = now.toLocaleTimeString('en-GB', { hour12: false });

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'alerts', label: 'Alert', badge: alertCount },
    { id: 'disha', label: 'Ask Disha' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (id) => {
    setMobileOpen(false);
    if (id === 'disha') {
      onOpenDisha();
      return;
    }
    onSelectNav(id);
  };

  return (
    <header
      style={{
        backgroundColor: '#FFFFFF',
        borderBottom: '2.5px solid #111111',
        padding: '12px 28px',
        position: 'sticky',
        top: 0,
        zIndex: 40,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        {/* Brand Logotype (Picture 2 capsule style + Railway Emblem) */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectNav('home');
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            color: '#111111',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#111111',
              color: '#FFC436',
              padding: '6px 14px',
              borderRadius: '9999px',
              border: '2px solid #111111',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.88rem',
              letterSpacing: '0.04em',
            }}
          >
            <TrainFront size={17} />
            TRAIN JUNCTION
          </span>
        </a>

        {/* Primary Nav Links (Picture 1 features) */}
        <nav
          className="desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '26px',
          }}
        >
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  borderBottom: isActive ? '2.5px solid #111111' : '2.5px solid transparent',
                  padding: '6px 2px',
                  fontFamily: 'var(--font-display)',
                  fontWeight: isActive ? 700 : 600,
                  fontSize: '0.95rem',
                  color: '#111111',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                {item.id === 'disha' && <MessageSquareCode size={15} />}
                {item.id === 'alerts' && <Bell size={15} />}
                {item.label}
                {item.badge > 0 && (
                  <span
                    style={{
                      backgroundColor: '#FFC436',
                      color: '#111111',
                      border: '1.5px solid #111111',
                      borderRadius: '9999px',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '1px 6px',
                      lineHeight: 1.2,
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Region Pill, Login, Sign Up, Live Timestamp */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: '4px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                className="btn-outline"
                onClick={() => setLang(lang === 'IN | EN' ? 'IN | HI' : 'IN | EN')}
                style={{ padding: '6px 14px', fontSize: '0.82rem' }}
                title="Switch Language"
              >
                <Globe size={14} />
                {lang}
                <ChevronDown size={13} />
              </button>

              <button
                className="btn-ink"
                onClick={() => onOpenAuth('login')}
                style={{ padding: '7px 16px', fontSize: '0.84rem' }}
              >
                <LogIn size={14} />
                Login
              </button>

              <button
                onClick={() => onOpenAuth('signup')}
                style={{
                  background: 'none',
                  border: 'none',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  color: '#111111',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '2px',
                }}
              >
                Sign Up <ChevronDown size={13} />
              </button>
            </div>

            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                fontWeight: 600,
                color: '#404040',
                letterSpacing: '0.02em',
              }}
            >
              {formattedDate} [{formattedTime}]
            </span>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="mobile-menu-btn"
            style={{
              display: 'none',
              background: '#FFC436',
              border: '2px solid #111111',
              borderRadius: '10px',
              padding: '6px',
              cursor: 'pointer',
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            marginTop: '12px',
            paddingTop: '12px',
            borderTop: '2px solid #111111',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="btn-outline"
              style={{ fontSize: '0.85rem', padding: '7px 14px' }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 960px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
