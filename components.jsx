import React from 'react'
import { doc, updateDoc } from 'firebase/firestore'


export default function ModeSelect({ user, db, setProfile }){
const choose = async (role)=>{
const ref = doc(db, 'users', user.uid)
await updateDoc(ref, { role })
const snapshot = await ref.get?.() // not supported in browser; just fetch again
// simple approach: re-read using getDoc
const { getDoc } = await import('firebase/firestore')
const snap = await getDoc(ref)
setProfile(snap.data())
}
return (
<div className="center-screen">
<h2>Welcome, choose how you'd like to use KalaaVerse</h2>
<div className="mode-grid">
<div className="card" onClick={()=>choose('creator')}>
<h3>Creator</h3>
<p>Create, publish, collaborate, and earn.</p>
</div>
<div className="card" onClick={()=>choose('explorer')}>
<h3>Explorer</h3>
<p>Discover stories, collect art, and support creators.</p>
</div>
</div>
</div>
)
}