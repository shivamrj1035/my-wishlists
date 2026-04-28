"use client";

import { useState } from "react";
import { addWishItem } from "@/lib/wishlistService";

export default function AddWishModal({ listId, onClose }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("General");
  const [target, setTarget] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) return;
    
    await addWishItem(listId, {
      title,
      category,
      target, // e.g., "Age 34", "2030"
    });
    onClose();
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center',
      alignItems: 'center', zIndex: 2000
    }}>
      <div className="glass animate-fade" style={{ padding: '40px', width: '90%', maxWidth: '500px' }}>
        <h2 style={{ marginBottom: '20px', color: 'var(--primary-color)' }}>Add New Goal</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>What's your wish?</label>
            <input 
              type="text" 
              placeholder="e.g. Mercedes Benz GLS"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                width: '100%', padding: '12px', borderRadius: '8px', 
                background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)',
                color: 'white'
              }}
            />
          </div>
          
          <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Category</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{
                  width: '100%', padding: '12px', borderRadius: '8px', 
                  background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)',
                  color: 'white'
                }}
              >
                <option value="Financial">Financial</option>
                <option value="Travel">Travel</option>
                <option value="Career">Career</option>
                <option value="Real Estate">Real Estate</option>
                <option value="Personal">Personal</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Target (Year/Age)</label>
              <input 
                type="text" 
                placeholder="e.g. 2030 or Age 34"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                style={{
                  width: '100%', padding: '12px', borderRadius: '8px', 
                  background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)',
                  color: 'white'
                }}
              />
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
            <button type="submit" className="primary" style={{ flex: 1 }}>Add to List</button>
            <button type="button" onClick={onClose} style={{
              flex: 1, background: 'transparent', border: '1px solid var(--glass-border)', color: 'white'
            }}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
