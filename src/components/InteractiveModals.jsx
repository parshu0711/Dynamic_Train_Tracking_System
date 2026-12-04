import React, { useState } from 'react';
import { X, Sparkles, Send, UserCheck } from 'lucide-react';

export function AuthModal({ mode, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(17, 17, 17, 0.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 60,
        padding: '16px',
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '420px',
          backgroundColor: '#FFFFFF',
          border: '2.5px solid #111111',
          borderRadius: '20px',
          boxShadow: 'var(--shadow-ink-lg)',
          padding: '24px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
            {mode === 'login' ? 'Passenger Login' : 'Create Rail Account'}
          </h3>
          <button
            onClick={onClose}
            style={{
              border: '2px solid #111111',
              backgroundColor: '#FFC436',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {submitted ? (
          <div
            style={{
              marginTop: '18px',
              padding: '16px',
              backgroundColor: '#E8F8EE',
              border: '2px solid #111111',
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontWeight: 600,
            }}
          >
            <UserCheck size={20} color="#0D6E35" />
            <span>
              {mode === 'login'
                ? 'Signed in to Train Junction! Live alerts synced.'
                : 'Account created! You can now save PNRs & track trains.'}
            </span>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            style={{ marginTop: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div className="field-box">
              <label className="field-label">Email or Mobile</label>
              <input className="field-input" type="text" required placeholder="passenger@rail.in" />
            </div>
            <div className="field-box">
              <label className="field-label">Password</label>
              <input className="field-input" type="password" required placeholder="••••••••" />
            </div>
            <button type="submit" className="btn-amber" style={{ marginTop: '4px', width: '100%' }}>
              {mode === 'login' ? 'Login to Dashboard' : 'Sign Up Now'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function AskDishaWidget({ open, onToggle }) {
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Hi! I am Disha, your Train Junction assistant. Ask about live train status, PNR, or platform info.',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userText = input.trim();
    setInput('');

    let reply = 'Train 12007 Shatabdi Express is currently On Time at Katpadi Jn (PF 2) at 118 km/h.';
    if (userText.toLowerCase().includes('pnr')) {
      reply = 'You can check any 10-digit PNR under the "PNR Status" tab — try sample PNR 4521890341.';
    } else if (userText.toLowerCase().includes('delay') || userText.toLowerCase().includes('12951')) {
      reply = '12951 Mumbai Rajdhani is running 8 mins behind schedule near Kota Jn (PF 1).';
    }

    setMessages((prev) => [...prev, { role: 'user', text: userText }, { role: 'bot', text: reply }]);
  };

  return (
    <>
      {/* Floating Sparkle Button (matches bottom-right icon in Picture 2) */}
      <button
        onClick={onToggle}
        aria-label="Ask Disha Assistant"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '54px',
          height: '54px',
          borderRadius: '16px',
          backgroundColor: '#111111',
          color: '#FFC436',
          border: '2.5px solid #FFC436',
          boxShadow: 'var(--shadow-ink)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 55,
        }}
      >
        <Sparkles size={24} />
      </button>

      {open && (
        <div
          style={{
            position: 'fixed',
            bottom: '90px',
            right: '24px',
            width: 'min(360px, calc(100vw - 32px))',
            backgroundColor: '#FFFFFF',
            border: '2.5px solid #111111',
            borderRadius: '20px',
            boxShadow: 'var(--shadow-ink-lg)',
            overflow: 'hidden',
            zIndex: 55,
          }}
        >
          <div
            style={{
              backgroundColor: '#FFC436',
              borderBottom: '2px solid #111111',
              padding: '12px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
              <Sparkles size={17} />
              <span>Ask Disha — Rail AI</span>
            </div>
            <button
              onClick={onToggle}
              style={{
                background: '#FFFFFF',
                border: '1.5px solid #111111',
                borderRadius: '50%',
                width: '26px',
                height: '26px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={14} />
            </button>
          </div>

          <div
            style={{
              padding: '14px',
              maxHeight: '260px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              backgroundColor: '#FFFDF7',
            }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                  backgroundColor: m.role === 'user' ? '#111111' : '#FFFFFF',
                  color: m.role === 'user' ? '#FFC436' : '#111111',
                  border: '1.5px solid #111111',
                  borderRadius: '14px',
                  padding: '8px 12px',
                  fontSize: '0.84rem',
                  maxWidth: '85%',
                }}
              >
                {m.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            style={{
              display: 'flex',
              gap: '8px',
              padding: '10px 12px',
              borderTop: '2px solid #111111',
              backgroundColor: '#FFFFFF',
            }}
          >
            <input
              type="text"
              placeholder="Ask about train 12007, PNR..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{
                flex: 1,
                border: '1.5px solid #111111',
                borderRadius: '9999px',
                padding: '7px 12px',
                outline: 'none',
                fontSize: '0.84rem',
              }}
            />
            <button
              type="submit"
              className="btn-ink"
              style={{ padding: '7px 12px', borderRadius: '9999px' }}
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
