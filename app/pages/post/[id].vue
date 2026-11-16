<script setup lang="ts">
const route = useRoute()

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
    ratingCount: 150,
    conclusion: 'The right language is the one your team can deploy reliably, not the one with the biggest benchmark hype.'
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
    ratingCount: 200,
    conclusion: 'We will see broader human-machine collaboration, but not a sudden replacement of expertise.'
  }
] as const

const comments = [
  { user: 'Rosa', text: 'This is a useful framing, but it assumes the “best” language is the same as the “best for a team.” That is not always true.' },
  { user: 'Noah', text: 'The conclusion could be stronger if it separated runtime performance from developer productivity.' },
  { user: 'Lena', text: 'I like the emphasis on reliability, but the article underplays the cost of legacy lock-in.' }
]

const currentPost = computed(() => posts.find(post => post.id === String(route.params.id)) ?? posts[0])
const latestRating = ref<{ value: number, reason: string } | null>(null)

function handleRating(payload: { value: number, reason: string }) {
  latestRating.value = payload
}

useSeoMeta({ title: `${currentPost.value.title} · Pushback` })
definePageMeta({ layout: 'default' })
</script>

<template>
  <div class="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
    <UCard>
      <div class="flex items-center gap-3 text-sm text-muted">
        <NuxtLink :to="`/u/${currentPost.author.username}`" class="flex items-center gap-3 hover:underline">
          <UAvatar :src="currentPost.author.avatar" :alt="currentPost.author.name" size="sm" />
          <span>{{ currentPost.author.name }}</span>
        </NuxtLink>
        <span>·</span>
        <span>{{ currentPost.createdAt }}</span>
        <span class="ml-auto rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
          {{ currentPost.topic }}
        </span>
      </div>

      <h1 class="mt-4 text-3xl font-bold tracking-tight">
        {{ currentPost.title }}
      </h1>

      <p class="mt-4 text-base leading-relaxed text-muted">
        {{ currentPost.about }}
      </p>

      <div class="mt-4 flex flex-wrap gap-2">
        <NuxtLink
          v-for="tag in currentPost.tags"
          :key="tag"
          :to="{ path: '/explore', query: { tag } }"
          class="rounded-full border border-default px-2.5 py-1 text-xs text-primary"
        >
          #{{ tag }}
        </NuxtLink>
      </div>

      <div class="mt-6 rounded-2xl border border-default bg-elevated/50 p-4">
        <p class="text-xs font-medium uppercase tracking-[0.16em] text-muted">
          Conclusion
        </p>
        <p class="mt-2 text-sm leading-relaxed text-muted">
          {{ currentPost.conclusion }}
        </p>
      </div>
    </UCard>

    <div id="pushback" class="mt-6">
      <RatingInput @submit="handleRating" />
      <div v-if="latestRating" class="mt-3 rounded-xl border border-default bg-elevated/40 p-3 text-sm text-muted">
        Latest rating: <strong class="text-default">{{ latestRating.value }} / 5</strong>
        <span v-if="latestRating.reason"> · {{ latestRating.reason }}</span>
      </div>
    </div>

    <div class="mt-8">
      <h2 class="mb-4 text-xl font-semibold">
        Pushbacks
      </h2>
      <div class="space-y-3">
        <UCard v-for="comment in comments" :key="comment.user">
          <div class="flex items-center gap-2 text-sm font-medium">
            <span>{{ comment.user }}</span>
            <span class="text-muted">said</span>
          </div>
          <p class="mt-2 text-sm leading-relaxed text-muted">
            {{ comment.text }}
          </p>
        </UCard>
      </div>
    </div>
  </div>
</template>
