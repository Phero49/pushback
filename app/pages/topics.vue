<script setup lang="ts">
useSeoMeta({ title: 'Topics · Pushback' })
definePageMeta({ layout: 'default' })

const topics = [
  { name: 'AI', description: 'Model behavior, safety, agency, and the societal impacts of intelligence systems.', count: 124 },
  { name: 'Philosophy', description: 'Reasoning, ethics, causality, and the big questions behind decision-making.', count: 89 },
  { name: 'Politics', description: 'Power, institutions, policies, and the trade-offs behind public choices.', count: 73 },
  { name: 'Science', description: 'Evidence, methods, and the frontier of what we know and how we know it.', count: 56 },
  { name: 'Economics', description: 'Markets, incentives, inequality, and how systems create outcomes.', count: 51 },
  { name: 'Technology', description: 'Product decisions, engineering trade-offs, and what new tools change.', count: 110 }
]
const { isSubscribedToTopic, toggleTopic } = useSubscriptions()
</script>

<template>
  <div class="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
    <div class="mb-8">
      <p class="text-sm font-medium text-primary">
        Topics
      </p>
      <h1 class="mt-1 text-3xl font-bold tracking-tight">
        Explore by subject
      </h1>
    </div>

    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <article
        v-for="topic in topics"
        :key="topic.name"
        class="rounded-2xl border border-default bg-elevated p-5 transition hover:border-primary/60"
      >
        <div class="flex items-center justify-between gap-2">
          <NuxtLink
            :to="{ path: '/explore', query: { tag: topic.name.toLowerCase() } }"
            class="text-lg font-semibold hover:text-primary"
          >
            {{ topic.name }}
          </NuxtLink>
          <span class="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            {{ topic.count }}
          </span>
        </div>
        <p class="mt-3 text-sm leading-relaxed text-muted">
          {{ topic.description }}
        </p>
        <div class="mt-4 flex items-center justify-between gap-3">
          <NuxtLink
            :to="{ path: '/explore', query: { tag: topic.name.toLowerCase() } }"
            class="text-sm text-primary hover:underline"
          >
            Browse posts
          </NuxtLink>
          <UButton
            size="sm"
            :color="isSubscribedToTopic(topic.name) ? 'primary' : 'neutral'"
            :variant="isSubscribedToTopic(topic.name) ? 'soft' : 'outline'"
            :icon="isSubscribedToTopic(topic.name) ? 'i-lucide-check' : 'i-lucide-plus'"
            :aria-pressed="isSubscribedToTopic(topic.name)"
            @click="toggleTopic(topic.name)"
          >
            {{ isSubscribedToTopic(topic.name) ? 'Subscribed' : 'Subscribe' }}
          </UButton>
        </div>
      </article>
    </div>
  </div>
</template>
