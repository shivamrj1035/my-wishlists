"use client";

import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import { useState, useEffect } from "react";
import { 
  createWishlist, 
  subscribeToWishlists, 
  subscribeToItems, 
  toggleItemStatus,
  updateWishlistVisibility 
} from "@/lib/wishlistService";
import AddWishModal from "@/components/AddWishModal";
import ShareModal from "@/components/ShareModal";

export default function Home() {
  const { user, loading: authLoading } = useAuth();
  const [wishlists, setWishlists] = useState([]);
  const [selectedList, setSelectedList] = useState(null);
  const [items, setItems] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [newListTitle, setNewListTitle] = useState("");

  useEffect(() => {
    if (user) {
      const unsubscribe = subscribeToWishlists(user.uid, (lists) => {
        setWishlists(lists);
      });
      return () => unsubscribe();
    }
  }, [user]);

  useEffect(() => {
    if (selectedList) {
      const unsubscribe = subscribeToItems(selectedList.id, (items) => {
        setItems(items);
      });
      return () => unsubscribe();
    }
  }, [selectedList]);

  const handleCreateList = async () => {
    if (!newListTitle) return;
    await createWishlist(user.uid, newListTitle);
    setNewListTitle("");
  };

  const toggleVisibility = async (listId, currentVisibility) => {
    const next = currentVisibility === 'private' ? 'shared' : 'private';
    await updateWishlistVisibility(listId, next);
  };

  if (authLoading) return null;

  return (
    <main>
      <Navbar />
      <div className="container animate-fade">
        {!user ? (
          <LandingView />
        ) : (
          <div style={{ marginTop: '40px' }}>
            {selectedList ? (
              <div className="animate-fade">
                <button onClick={() => setSelectedList(null)} style={{
                  background: 'transparent', color: 'var(--text-secondary)', marginBottom: '20px'
                }}>← Back to Lists</button>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                  <div>
                    <h1 style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      {selectedList.title}
                      <span 
                        onClick={() => toggleVisibility(selectedList.id, selectedList.visibility)}
                        style={{ 
                          fontSize: '0.7rem', 
                          background: selectedList.visibility === 'private' ? 'rgba(255,255,255,0.1)' : 'rgba(0,170,255,0.2)',
                          padding: '4px 10px',
                          borderRadius: '20px',
                          cursor: 'pointer',
                          color: selectedList.visibility === 'private' ? 'var(--text-secondary)' : 'var(--primary-color)',
                          border: '1px solid currentColor'
                        }}
                      >
                        {selectedList.visibility === 'private' ? '🔒 Private' : '🌐 Shared'}
                      </span>
                    </h1>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button style={{
                      background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid var(--glass-border)', padding: '10px 15px'
                    }} onClick={() => setShowShareModal(true)}>Share</button>
                    <button className="primary" onClick={() => setShowAddModal(true)}>+ Add Item</button>
                  </div>
                </div>

                <div style={{ display: 'grid', gap: '15px' }}>
                  {items.map(item => (
                    <div key={item.id} className="glass animate-fade" style={{
                      padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      opacity: item.isCompleted ? 0.6 : 1
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <div 
                          onClick={() => toggleItemStatus(selectedList.id, item.id, item.isCompleted)}
                          style={{
                            width: '24px', height: '24px', borderRadius: '6px', border: '2px solid var(--primary-color)',
                            cursor: 'pointer', background: item.isCompleted ? 'var(--primary-color)' : 'transparent',
                            display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#000', fontWeight: 'bold'
                          }}
                        >
                          {item.isCompleted && "✓"}
                        </div>
                        <div>
                          <h4 style={{ textDecoration: item.isCompleted ? 'line-through' : 'none' }}>{item.title}</h4>
                          <div style={{ display: 'flex', gap: '10px', fontSize: '0.75rem', marginTop: '5px' }}>
                            <span style={{ color: 'var(--accent-color)' }}>{item.category}</span>
                            {item.target && <span style={{ color: 'var(--text-secondary)' }}>Target: {item.target}</span>}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {items.length === 0 && <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '40px' }}>No items yet. Add your first wish!</p>}
                </div>
              </div>
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                  <h1>My Wishlists</h1>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <input 
                      type="text" 
                      placeholder="New List Title..." 
                      value={newListTitle}
                      onChange={(e) => setNewListTitle(e.target.value)}
                      style={{
                        padding: '10px', borderRadius: '8px', background: 'var(--glass-bg)',
                        border: '1px solid var(--glass-border)', color: 'white'
                      }}
                    />
                    <button className="primary" onClick={handleCreateList}>Create</button>
                  </div>
                </div>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                  gap: '20px'
                }}>
                  {wishlists.map(list => (
                    <div 
                      key={list.id} 
                      className="glass animate-fade" 
                      onClick={() => setSelectedList(list)}
                      style={{ padding: '25px', cursor: 'pointer', transition: 'transform 0.2s' }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                        <h3 style={{ color: 'var(--primary-color)' }}>{list.title}</h3>
                        <span style={{ 
                          fontSize: '0.7rem', 
                          background: list.visibility === 'private' ? 'rgba(255,255,255,0.05)' : 'rgba(0,170,255,0.1)', 
                          padding: '4px 8px', borderRadius: '4px',
                          color: list.visibility === 'private' ? 'var(--text-secondary)' : 'var(--primary-color)'
                        }}>
                          {list.visibility === 'private' ? 'Private' : 'Shared'}
                        </span>
                      </div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Click to manage your goals.</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {showAddModal && <AddWishModal listId={selectedList.id} onClose={() => setShowAddModal(false)} />}
      {showShareModal && <ShareModal list={selectedList} onClose={() => setShowShareModal(false)} />}
    </main>
  );
}

function LandingView() {
  return (
    <div style={{
      height: '70vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>
        Your Future, <span style={{ color: 'var(--primary-color)' }}>Tracked.</span>
      </h1>
      <p style={{ maxWidth: '600px', fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '40px' }}>
        A sophisticated way to manage your life goals, from that Mercedes GLS to your next trip to Vietnam. Share your journey or keep it private.
      </p>
      <div className="glass" style={{ padding: '40px', maxWidth: '400px' }}>
        <h3 style={{ marginBottom: '20px' }}>Ready to start your list?</h3>
        <p style={{ fontSize: '0.9rem', marginBottom: '30px', color: 'var(--text-secondary)' }}>
          Sign in with Google to create your personalized wishlist and sync it across all your devices.
        </p>
      </div>
    </div>
  );
}
