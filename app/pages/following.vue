<script setup lang="ts">
useSeoMeta({ title: 'Following · Pushback' })
definePageMeta({ layout: 'default' })

const { subscriptions, toggleTopic, togglePerson } = useSubscriptions()

const people = [
  { name: 'Alex', username: 'alex', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1a?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  { name: 'Dr. Evelyn Reed', username: 'evelyn', avatar: 'https://images.unsplash.com/photo-1573497491208-69d192dc962d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  { name: 'Mike Johnson', username: 'mike', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' }
]

const followedPeople = computed(() => people.filter(person => subscriptions.value.people.includes(person.username)))
</script>

<template>
  <div class="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
    <div class="mb-6">
      <p class="text-sm font-medium text-primary">
        Your subscriptions
      </p>
      <h1 class="mt-1 text-3xl font-bold">
        Following
      </h1>
      <p class="mt-2 text-sm text-muted">
        Topics and people you follow are saved in this browser.
      </p>
    </div>

    <div class="space-y-6">
      <section>
        <h2 class="mb-3 text-lg font-semibold">
          Topics
        </h2>
        <div v-if="subscriptions.topics.length" class="flex flex-wrap gap-2">
          <div
            v-for="topic in subscriptions.topics"
            :key="topic"
            class="flex items-center gap-2 rounded-full border border-default bg-elevated py-1 pl-3 pr-1"
          >
            <NuxtLink
              :to="{ path: '/explore', query: { tag: topic } }"
              class="text-sm font-medium capitalize hover:text-primary"
            >
              {{ topic }}
            </NuxtLink>
            <UButton
              size="xs"
              color="neutral"
              variant="ghost"
              icon="i-lucide-x"
              :aria-label="`Unsubscribe from ${topic}`"
              @click="toggleTopic(topic)"
            />
          </div>
        </div>
        <p v-else class="text-sm text-muted">
          No topic subscriptions yet. Browse <NuxtLink to="/topics" class="text-primary hover:underline">topics</NuxtLink> to get started.
        </p>
      </section>

      <section>
        <h2 class="mb-3 text-lg font-semibold">
          People
        </h2>
        <div v-if="followedPeople.length" class="space-y-2">
          <div
            v-for="person in followedPeople"
            :key="person.username"
            class="flex items-center justify-between gap-4 rounded-xl border border-default bg-elevated p-3"
          >
            <NuxtLink :to="`/u/${person.username}`" class="flex min-w-0 items-center gap-3 hover:text-primary">
              <UAvatar :src="person.avatar" :alt="person.name" />
              <span class="min-w-0">
                <span class="block truncate font-medium">{{ person.name }}</span>
                <span class="block text-sm text-muted">@{{ person.username }}</span>
              </span>
            </NuxtLink>
            <UButton
              size="sm"
              label="Following"
              icon="i-lucide-check"
              color="neutral"
              variant="outline"
              @click="togglePerson(person.username)"
            />
          </div>
        </div>
        <p v-else class="text-sm text-muted">
          You are not following anyone yet. Visit a <NuxtLink to="/explore" class="text-primary hover:underline">profile</NuxtLink> to follow someone.
        </p>
      </section>
    </div>
  </div>
</template>
