"use client";

import { useState } from "react";
import { doc, updateDoc, arrayUnion } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function ShareModal({ list, onClose }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleShare = async (e) => {
    e.preventDefault();
    if (!email) return;
    
    try {
      const listRef = doc(db, "wishlists", list.id);
      await updateDoc(listRef, {
        sharedWith: arrayUnion(email),
        visibility: 'shared'
      });
      setStatus("Shared successfully!");
      setEmail("");
      setTimeout(onClose, 1500);
    } catch (error) {
      console.error(error);
      setStatus("Error sharing.");
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center',
      alignItems: 'center', zIndex: 2000
    }}>
      <div className="glass animate-fade" style={{ padding: '40px', width: '90%', maxWidth: '400px' }}>
        <h2 style={{ marginBottom: '10px', color: 'var(--primary-color)' }}>Share Wishlist</h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Enter a Gmail ID to share your goals with them.
        </p>
        
        <form onSubmit={handleShare}>
          <input 
            type="email" 
            placeholder="friend@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: '100%', padding: '12px', borderRadius: '8px', 
              background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)',
              color: 'white', marginBottom: '20px'
            }}
          />
          
          {status && <p style={{ fontSize: '0.8rem', marginBottom: '10px', color: 'var(--success-color)' }}>{status}</p>}
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" className="primary" style={{ flex: 1 }}>Share</button>
            <button type="button" onClick={onClose} style={{
              flex: 1, background: 'transparent', border: '1px solid var(--glass-border)', color: 'white'
            }}>Close</button>
          </div>
        </form>
      </div>
    </div>
  );
}
