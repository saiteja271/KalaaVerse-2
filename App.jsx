import React, { useEffect, useState } from 'react'
import { firebaseConfig } from './firebaseConfig'
import ModeSelect from './components/ModeSelect'
import CreatorDashboard from './components/CreatorDashboard'
import ExplorerHome from './components/ExplorerHome'


initializeApp(firebaseConfig)
const auth = getAuth()
const db = getFirestore()


export default function App(){
const [user, setUser] = useState(null)
const [profile, setProfile] = useState(null)
const navigate = useNavigate()


useEffect(()=>{
return onAuthStateChanged(auth, async (u)=>{
if(u){
setUser(u)
// fetch profile
const pdoc = await getDoc(doc(db, 'users', u.uid))
if(pdoc.exists()) setProfile(pdoc.data())
else setProfile(null)
} else {
setUser(null)
setProfile(null)
}
})
},[])


const loginWithGoogle = async ()=>{
const provider = new GoogleAuthProvider()
const res = await signInWithPopup(auth, provider)
const u = res.user
// ensure user doc
const userRef = doc(db, 'users', u.uid)
const snapshot = await getDoc(userRef)
if(!snapshot.exists()){
await setDoc(userRef, { uid: u.uid, name: u.displayName, email: u.email, role: null, createdAt: Date.now() })
}
}


const logout = async ()=>{
await signOut(auth)
navigate('/')
}


if(!user) return (
<div className="center-screen">
<h1>KalaaVerse — MVP</h1>
<p>Creator + Explorer dual-mode demo</p>
<button onClick={loginWithGoogle} className="btn">Sign in with Google</button>
</div>
)


if(user && !profile) return (
<ModeSelect user={user} db={db} setProfile={setProfile} />
)


if(profile?.role === 'creator') return <CreatorDashboard user={user} profile={profile} logout={logout} db={db} />
return <ExplorerHome user={user} profile={profile} logout={logout} db={db} />
}