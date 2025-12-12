import React, { useEffect, useState } from 'react'
const [body, setBody] = useState('')
const [myPosts, setMyPosts] = useState([])


useEffect(()=>{
const load = async ()=>{
const q = query(collection(db, 'posts'), where('authorId','==', user.uid))
const snaps = await getDocs(q)
setMyPosts(snaps.docs.map(d=>({ id: d.id, ...d.data() })))
}
load()
},[])


const publish = async ()=>{
if(!title || !body) return alert('fill both')
await addDoc(collection(db,'posts'),{
title, body, authorId: user.uid, authorName: profile.name, createdAt: Date.now(), views:0, tips:0, published:true
})
setTitle(''); setBody('')
// refresh
const q = query(collection(db, 'posts'), where('authorId','==', user.uid))
const snaps = await getDocs(q)
setMyPosts(snaps.docs.map(d=>({ id: d.id, ...d.data() })))
}


return (
<div className="container">
<header>
<h2>Creator Dashboard</h2>
<div>
<span>{profile.name}</span>
<button onClick={logout} className="btn small">Logout</button>
</div>
</header>


<section className="card">
<h3>New Post / Story</h3>
<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" />
<textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="Write your story or paste art description..."></textarea>
<button onClick={publish} className="btn">Publish</button>
</section>


<section>
<h3>My Posts</h3>
{myPosts.map(p=> (
<div key={p.id} className="post-card">
<h4>{p.title}</h4>
<p>{p.body.slice(0,200)}...</p>
<small>views: {p.views} · tips: {p.tips}</small>
</div>
))}
</section>
</div>
)
}