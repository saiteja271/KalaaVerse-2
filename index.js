

const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();


exports.simpleTip = functions.https.onCall(async (data, context) => {
if(!context.auth) throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated')
const { postId, amount } = data
if(!postId || !amount) throw new functions.https.HttpsError('invalid-argument','Missing')


const postRef = db.collection('posts').doc(postId)
await db.runTransaction(async (t)=>{
const snap = await t.get(postRef)
if(!snap.exists) throw new functions.https.HttpsError('not-found','Post not found')
const currentTips = snap.data().tips || 0
t.update(postRef, { tips: currentTips + amount })
})
return { success: true }
})