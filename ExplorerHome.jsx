import React, { useEffect, useState } from 'react';
import { collection, getDocs, orderBy, query, updateDoc, doc } from 'firebase/firestore';

export default function ExplorerHome({ user, profile, logout, db }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const load = async () => {
      const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
      const snaps = await getDocs(q);
      setPosts(snaps.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    load();
  }, []);

  const tip = async (postId) => {
    const ref = doc(db, 'posts', postId);

    await updateDoc(ref, {
      tips: (Math.floor(Math.random() * 5) + 1)
    });

    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    const snaps = await getDocs(q);
    setPosts(snaps.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  return (
    <div className="container">
      <header>
        <h2>Explorer Home</h2>
        <div>
          <span>{profile.name}</span>
          <button onClick={logout} className="btn small">Logout</button>
        </div>
      </header>

      <section>
        {posts.map(p => (
          <div key={p.id} className="post-card">
            <h3>{p.title}</h3>
            <p>{p.body.slice(0, 300)}...</p>
            <small>by {p.authorName}</small>

            <div className="post-actions">
              <button onClick={() => tip(p.id)} className="btn small">
                Tip Creator
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
