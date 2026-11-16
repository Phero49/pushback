export const useAuth = () => {
  const user = useState<{
    name: string
    username: string
    avatar?: string
  } | null>(
    'auth-user',
    () => ({ name: 'Demo User', username: 'demo' }) // set to null to preview logged-out state
  )
  const unread = useState('unread-count', () => 3)
  const isLoggedIn = computed(() => !!user.value)

  const logout = async () => {
    user.value = null
    await navigateTo('/login')
  }

  return { user, unread, isLoggedIn, logout }
}
