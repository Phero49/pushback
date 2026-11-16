import {
  GoogleAuthProvider,
  isSignInWithEmailLink,
  sendSignInLinkToEmail,
  signInWithEmailLink,
  signInWithPopup,
  signOut,
  updateProfile,
  type User as FirebaseUser
} from 'firebase/auth'

export const useAuth = () => {
  const { $firebaseAuth, $firebaseConfigError } = useNuxtApp()
  const user = useState<{
    uid?: string
    email?: string | null
    name: string
    username: string
    avatar?: string
  } | null>('auth-user', () => null)
  const authReady = useState('auth-ready', () => false)
  const unread = useState('unread-count', () => 3)
  const isLoggedIn = computed(() => !!user.value)
  const toast = useToast()
  const runtimeConfig = useRuntimeConfig()

  function requireFirebaseAuth() {
    if (!$firebaseAuth) {
      throw new Error($firebaseConfigError || 'Firebase authentication is unavailable.')
    }
    return $firebaseAuth
  }

  async function notifyBackend(firebaseUser: FirebaseUser, username?: string) {
    const idToken = await firebaseUser.getIdToken()
    try {
      await $fetch(runtimeConfig.public.authSessionEndpoint, {
        method: 'POST',
        body: { idToken, username }
      })
    } catch (error) {
      console.error('Firebase authentication succeeded, but backend session sync failed.', error)
      toast.add({
        title: 'Signed in with Firebase',
        description: 'The server session endpoint is not ready yet. Client authentication is active.',
        color: 'warning',
        icon: 'i-lucide-triangle-alert'
      })
    }
  }

  async function sendEmailSignInLink(email: string, username?: string) {
    const auth = requireFirebaseAuth()
    const continuationUrl = new URL('/auth/complete', window.location.origin)
    if (username) continuationUrl.searchParams.set('username', username.trim())

    await sendSignInLinkToEmail(auth, email.trim(), {
      url: continuationUrl.toString(),
      handleCodeInApp: true
    })
    window.localStorage.setItem('pushback-signin-email', email.trim())
  }

  async function completeEmailSignIn(email: string, link: string, username?: string) {
    const auth = requireFirebaseAuth()
    if (!isSignInWithEmailLink(auth, link)) {
      throw new Error('This sign-in link is invalid or has expired. Request a new link and try again.')
    }

    const credential = await signInWithEmailLink(auth, email.trim(), link)
    if (username) {
      await updateProfile(credential.user, { displayName: username.trim() })
    }
    await notifyBackend(credential.user, username?.trim())
    window.localStorage.removeItem('pushback-signin-email')
  }

  async function signInWithGoogle(username?: string) {
    const auth = requireFirebaseAuth()
    const credential = await signInWithPopup(auth, new GoogleAuthProvider())
    const accountUsername = username?.trim()
      || credential.user.email?.split('@')[0]
        ?.replace(/[^a-zA-Z0-9_]/g, '')
        .slice(0, 20)
      || 'member'
    if (username && credential.user.displayName !== username.trim()) {
      await updateProfile(credential.user, { displayName: username.trim() })
    }
    await notifyBackend(credential.user, accountUsername)
  }

  const logout = async () => {
    const auth = requireFirebaseAuth()
    await signOut(auth)
    await navigateTo('/login')
  }

  return {
    user,
    unread,
    authReady,
    isLoggedIn,
    firebaseConfigError: $firebaseConfigError,
    sendEmailSignInLink,
    completeEmailSignIn,
    signInWithGoogle,
    logout
  }
}
