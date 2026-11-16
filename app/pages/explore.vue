<script setup lang="ts">
const route = useRoute()
const tagFilter = computed(() => {
  const value = route.query.tag
  return typeof value === 'string' ? value : ''
})
const { recordTopic } = useRecentTopics()
watch(tagFilter, (tag) => {
  if (tag) recordTopic(tag)
}, { immediate: true })
const query = ref(tagFilter.value || '')
const featuredTags = ['ai', 'ethics', 'politics', 'science', 'philosophy', 'economics', 'technology']

const posts = [
  {
    id: '1',
    title: 'What Is the Best Programming Language?',
    topic: 'Technology',
    author: {
      name: 'Alex',
      username: 'alex',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1a?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    createdAt: '2 hours ago',
    about: 'A deep dive into the pros and cons of the top 5 programming languages in 2025.',
    tags: ['programming', 'technology', 'opinion'],
    provider: 'chatgpt',
    pushbackCount: 12,
    ratingAvg: 4.2,
    ratingCount: 150
  },
  {
    id: '2',
    title: 'The Future of Artificial Intelligence',
    topic: 'Technology',
    author: {
      name: 'Dr. Evelyn Reed',
      username: 'evelyn',
      avatar: 'https://images.unsplash.com/photo-1573497491208-69d192dc962d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    createdAt: '5 hours ago',
    about: 'Exploring the latest breakthroughs in AI and what to expect in the next decade.',
    tags: ['ai', 'technology', 'future'],
    provider: 'deepseek',
    pushbackCount: 8,
    ratingAvg: 4.8,
    ratingCount: 200
  },
  {
    id: '3',
    title: 'Why Chocolate Is Good for Your Health',
    topic: 'Health',
    author: {
      name: 'Mike Johnson',
      username: 'mike',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    createdAt: '1 day ago',
    about: 'Discover the science behind the health benefits of dark chocolate and how to incorporate it into your diet.',
    tags: ['health', 'food', 'wellness'],
    provider: 'claude',
    pushbackCount: 4,
    ratingAvg: 3.9,
    ratingCount: 80
  }
] as const

const visiblePosts = computed(() => {
  const normalized = query.value.trim().toLowerCase()
  return posts.filter((post) => {
    const matchesTag = !tagFilter.value || post.tags.includes(tagFilter.value)
    const matchesQuery = !normalized || post.title.toLowerCase().includes(normalized) || post.about.toLowerCase().includes(normalized) || post.tags.some(tag => tag.toLowerCase().includes(normalized))
    return matchesTag && matchesQuery
  })
})

useSeoMeta({ title: 'Explore · Pushback' })
definePageMeta({ layout: 'default' })
</script>

<template>
  <div class="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
    <div class="mb-6 flex flex-col gap-4">
      <div>
        <p class="text-sm font-medium text-primary">
          Explore
        </p>
        <h1 class="mt-1 text-3xl font-bold tracking-tight">
          Browse arguments worth challenging
        </h1>
      </div>

      <UInput
        v-model="query"
        icon="i-lucide-search"
        size="lg"
        placeholder="Search posts or tags"
      />
    </div>

    <div class="mb-6">
      <p class="mb-3 text-sm font-medium text-muted">
        Popular topics
      </p>
      <div class="flex flex-wrap gap-2">
        <NuxtLink
          v-for="tag in featuredTags"
          :key="tag"
          :to="{ path: '/explore', query: { tag } }"
          class="rounded-full border border-default bg-elevated px-3 py-1.5 text-sm text-muted transition hover:border-primary/50 hover:text-primary"
        >
          #{{ tag }}
        </NuxtLink>
      </div>
    </div>

    <div v-if="visiblePosts.length" class="space-y-3">
      <PostCard
        v-for="post in visiblePosts"
        :key="post.id"
        :post="post"
      />
    </div>

    <UCard v-else>
      <div class="text-center">
        <h2 class="text-lg font-semibold">
          Nothing matched this filter
        </h2>
        <p class="mt-1 text-sm text-muted">
          Try another tag or a broader search.
        </p>
      </div>
    </UCard>
  </div>
</template>
