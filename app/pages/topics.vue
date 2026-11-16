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
      <NuxtLink
        v-for="topic in topics"
        :key="topic.name"
        :to="{ path: '/explore', query: { tag: topic.name.toLowerCase() } }"
        class="rounded-2xl border border-default bg-elevated p-5 transition hover:border-primary/60 hover:bg-elevated/80"
      >
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-lg font-semibold">
            {{ topic.name }}
          </h2>
          <span class="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            {{ topic.count }}
          </span>
        </div>
        <p class="mt-3 text-sm leading-relaxed text-muted">
          {{ topic.description }}
        </p>
      </NuxtLink>
    </div>
  </div>
</template>
