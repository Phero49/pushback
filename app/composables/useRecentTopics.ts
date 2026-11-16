const MAX_RECENT_TOPICS = 8

export function useRecentTopics() {
  const recentTopics = useCookie<string[]>('pushback-recent-topics', {
    default: () => [],
    maxAge: 60 * 60 * 24 * 90,
    sameSite: 'lax'
  })

  function recordTopic(topic: string) {
    const normalized = topic.trim().toLowerCase()
    if (!normalized) return

    recentTopics.value = [
      normalized,
      ...recentTopics.value.filter(item => item.toLowerCase() !== normalized)
    ].slice(0, MAX_RECENT_TOPICS)
  }

  return { recentTopics, recordTopic }
}
