"use client";

import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, loginWithGoogle, logout } = useAuth();

  return (
    <nav className="glass" style={{
      margin: '20px',
      padding: '15px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: '20px',
      zIndex: 1000
    }}>
      <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary-color)' }}>
        WishTrack
      </div>
      
      <div>
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {user.displayName}
            </span>
            <img 
              src={user.photoURL} 
              alt="Profile" 
              style={{ width: '35px', height: '35px', borderRadius: '50%', border: '2px solid var(--primary-color)' }}
            />
            <button onClick={logout} style={{
              background: 'transparent',
              color: 'var(--text-primary)',
              border: '1px solid var(--glass-border)',
              padding: '6px 12px'
            }}>
              Logout
            </button>
          </div>
        ) : (
          <button className="primary" onClick={loginWithGoogle}>
            Connect with Google
          </button>
        )}
      </div>
    </nav>
  );
}
