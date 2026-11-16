interface Subscriptions {
  topics: string[]
  people: string[]
}

function normalize(value: string) {
  return value.trim().toLowerCase()
}

export function useSubscriptions() {
  const subscriptions = useCookie<Subscriptions>('pushback-subscriptions', {
    default: () => ({ topics: [], people: [] }),
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax'
  })

  function toggle(kind: keyof Subscriptions, value: string) {
    const key = normalize(value)
    if (!key) return

    const current = subscriptions.value[kind]
    subscriptions.value = {
      ...subscriptions.value,
      [kind]: current.includes(key)
        ? current.filter(item => item !== key)
        : [...current, key]
    }
  }

  return {
    subscriptions,
    isSubscribedToTopic: (topic: string) => subscriptions.value.topics.includes(normalize(topic)),
    isFollowingPerson: (username: string) => subscriptions.value.people.includes(normalize(username)),
    toggleTopic: (topic: string) => toggle('topics', topic),
    togglePerson: (username: string) => toggle('people', username)
  }
}
