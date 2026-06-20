import { initializeApp, getApps } from 'firebase/app'
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut as firebaseSignOut,
} from 'firebase/auth'

const firebaseConfig = {
    apiKey: "AIzaSyA7YUVE7__6QRDsR1YvUFzN2c5H6SPZmxY",
    authDomain: "paintmatch-3be37.firebaseapp.com",
    projectId: "paintmatch-3be37",
    storageBucket: "paintmatch-3be37.firebasestorage.app",
    messagingSenderId: "878049324201",
    appId: "1:878049324201:web:c937e4b1737037edd80db8",
}

// Prevent duplicate initialization
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
const auth = getAuth(app)
const provider = new GoogleAuthProvider()

// Always show account selector
provider.setCustomParameters({ prompt: 'select_account' })

export async function signInWithGoogle() {
    try {
        const result = await signInWithPopup(auth, provider)
        return result.user
    } catch (err: any) {
        throw new Error(err.message)
    }
}

export async function signOutGoogle() {
    try {
        await firebaseSignOut(auth)
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        window.location.href = '/'
    } catch (err: any) {
        throw new Error(err.message)
    }
}

export { auth, provider }