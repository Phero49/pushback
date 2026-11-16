import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAnalytics, isSupported } from 'firebase/analytics'
import {
  getAuth,
  onAuthStateChanged,
  type Auth,
  type User as FirebaseUser
} from 'firebase/auth'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const firebaseConfig = config.public.firebase
  const authUser = useState<{
    uid?: string
    email?: string | null
    name: string
    username: string
    avatar?: string
  } | null>('auth-user', () => null)
  const authReady = useState('auth-ready', () => false)

  const missingConfig = ['apiKey', 'authDomain', 'projectId', 'appId']
    .filter(key => !firebaseConfig[key as keyof typeof firebaseConfig])

  let firebaseAuth: Auth | null = null
  const firebaseConfigError = missingConfig.length
    ? `Firebase is not configured. Set NUXT_PUBLIC_FIREBASE_${missingConfig.map(key => key.replace(/[A-Z]/g, letter => `_${letter}`).toUpperCase()).join(', NUXT_PUBLIC_FIREBASE_')}.`
    : null

  if (!firebaseConfigError) {
    const app = getApps().length ? getApp() : initializeApp(firebaseConfig)
    firebaseAuth = getAuth(app)

    isSupported().then((supported) => {
      if (supported) getAnalytics(app)
    }).catch((error: unknown) => {
      console.warn('Firebase Analytics could not be initialized.', error)
    })

    onAuthStateChanged(firebaseAuth, (firebaseUser: FirebaseUser | null) => {
      const username = firebaseUser?.email
        ?.split('@')[0]
        ?.replace(/[^a-zA-Z0-9_]/g, '')
        .slice(0, 20) || 'member'
      authUser.value = firebaseUser ? {
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Member',
        username: firebaseUser.displayName && /^[a-zA-Z0-9_]{3,20}$/.test(firebaseUser.displayName)
          ? firebaseUser.displayName
          : username,
        avatar: firebaseUser.photoURL || undefined
      } : null
      authReady.value = true
    })
  } else {
    authReady.value = true
  }

  return {
    provide: {
      firebaseAuth,
      firebaseConfigError
    }
  }
})
