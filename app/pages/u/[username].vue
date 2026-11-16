<script setup lang="ts">
const route = useRoute()
const username = computed(() => String(route.params.username ?? 'demo'))

const people = {
  demo: {
    name: 'Demo User',
    username: 'demo',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Testing claims and challenging the logic behind them.',
    followers: 584,
    following: 91
  },
  alex: {
    name: 'Alex',
    username: 'alex',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1a?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Arguing with software, systems, and the ways people optimize them.',
    followers: 1280,
    following: 202
  },
  evelyn: {
    name: 'Dr. Evelyn Reed',
    username: 'evelyn',
    avatar: 'https://images.unsplash.com/photo-1573497491208-69d192dc962d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Researching what makes AI arguments persuasive, and where they fail.',
    followers: 2310,
    following: 318
  },
  mike: {
    name: 'Mike Johnson',
    username: 'mike',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'Turning messy claims into concrete evidence and better questions.',
    followers: 632,
    following: 145
  }
} as const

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

const profile = computed(() => {
  const current = people[username.value as keyof typeof people] ?? {
    name: username.value,
    username: username.value,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    bio: 'This user has not published a bio yet.',
    followers: 0,
    following: 0
  }
  return current
})

const profilePosts = computed(() => posts.filter(post => post.author.username === username.value))
const { isFollowingPerson, togglePerson } = useSubscriptions()

useSeoMeta({ title: `${profile.value.name} (@${username}) · Pushback` })
definePageMeta({ layout: 'default' })
</script>

<template>
  <div class="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
    <UCard class="mb-6">
      <div class="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div class="flex items-center gap-4">
          <UAvatar :src="profile.avatar" :alt="profile.name" size="xl" />
          <div>
            <h1 class="text-2xl font-bold">
              {{ profile.name }}
            </h1>
            <p class="text-sm text-muted">
              @{{ profile.username }}
            </p>
          </div>
        </div>

        <div class="flex gap-2">
          <UButton
            :label="isFollowingPerson(profile.username) ? 'Following' : 'Follow'"
            :icon="isFollowingPerson(profile.username) ? 'i-lucide-check' : 'i-lucide-user-plus'"
            :color="isFollowingPerson(profile.username) ? 'neutral' : 'primary'"
            :variant="isFollowingPerson(profile.username) ? 'outline' : 'solid'"
            :aria-pressed="isFollowingPerson(profile.username)"
            @click="togglePerson(profile.username)"
          />
          <UButton color="neutral" variant="outline" label="Message" />
        </div>
      </div>

      <p class="mt-5 text-sm leading-relaxed text-muted">
        {{ profile.bio }}
      </p>

      <div class="mt-5 flex flex-wrap gap-6 text-sm text-muted">
        <span><strong class="text-default">{{ profile.followers }}</strong> followers</span>
        <span><strong class="text-default">{{ profile.following }}</strong> following</span>
        <span><strong class="text-default">{{ profilePosts.length }}</strong> posts</span>
      </div>
    </UCard>

    <div class="space-y-3">
      <div v-if="profilePosts.length" v-for="post in profilePosts" :key="post.id">
        <PostCard :post="post" />
      </div>

      <UCard v-else>
        <div class="text-center">
          <h2 class="text-lg font-semibold">
            No posts yet
          </h2>
          <p class="mt-1 text-sm text-muted">
            This profile is empty for now.
          </p>
        </div>
      </UCard>
    </div>
  </div>
</template>
