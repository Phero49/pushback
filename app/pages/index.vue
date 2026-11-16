<template>
  <div class="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
    <UCard v-if="!isLoggedIn" class="mb-6 border-primary/30 bg-primary/5">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex items-start gap-3">
          <div class="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <UIcon name="i-lucide-user-round-plus" class="size-5" />
          </div>
          <div>
            <h2 class="font-semibold">
              You're browsing as a guest
            </h2>
            <p class="mt-1 text-sm text-muted">
              Sign in to follow people, subscribe to topics, and join the discussion.
            </p>
          </div>
        </div>
        <div class="flex shrink-0 gap-2 pl-[52px] sm:pl-0">
          <UButton to="/login" color="neutral" variant="outline">
            Log in
          </UButton>
          <UButton to="/signup">
            Create account
          </UButton>
        </div>
      </div>
    </UCard>

    <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
      <section class="min-w-0" aria-label="Recent posts">
        <div class="mb-4">
          <h1 class="text-xl font-bold">
            Latest discussions
          </h1>
          <p class="mt-1 text-sm text-muted">
            Ideas worth testing, from people worth hearing.
          </p>
        </div>
        <div class="divide-y divide-default overflow-hidden rounded-2xl border border-default">
          <PostCard
            v-for="value in source"
            :key="value.id"
            :post="value"
          />
        </div>
      </section>

      <aside class="space-y-4">
        <UCard>
          <template #header>
            <div class="flex items-center gap-2">
              <UIcon name="i-lucide-history" class="size-4 text-primary" />
              <h2 class="font-semibold">
                Recently explored
              </h2>
            </div>
          </template>

          <div v-if="recentTopics.length" class="flex flex-wrap gap-2">
            <NuxtLink
              v-for="topic in recentTopics"
              :key="topic"
              :to="{ path: '/explore', query: { tag: topic } }"
              class="rounded-full border border-default px-3 py-1.5 text-sm capitalize transition hover:border-primary/50 hover:text-primary"
            >
              #{{ topic }}
            </NuxtLink>
          </div>
          <div v-else class="space-y-3">
            <p class="text-sm leading-relaxed text-muted">
              Topics you browse will show up here so you can pick up where you left off.
            </p>
            <UButton to="/topics" color="neutral" variant="outline" size="sm" block>
              Explore topics
            </UButton>
          </div>
        </UCard>

        <UCard>
          <h2 class="font-semibold">
            Find your next discussion
          </h2>
          <p class="mt-1 text-sm text-muted">
            Browse arguments by topic or search for a point of view.
          </p>
          <UButton to="/explore" icon="i-lucide-compass" color="neutral" variant="outline" size="sm" class="mt-4" block>
            Explore posts
          </UButton>
        </UCard>
      </aside>
    </div>
  </div>
</template>

<script lang="ts" setup>
const { isLoggedIn } = useAuth()
const { recentTopics } = useRecentTopics()

const source = ref([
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
    about: 'A look at the evidence behind dark chocolate claims, including potential benefits and limits.',
    tags: ['health', 'food', 'wellness'],
    provider: 'claude',
    pushbackCount: 4,
    ratingAvg: 3.9,
    ratingCount: 80
  }
])

definePageMeta({
  layout: 'default'
})
</script>

<style></style>
