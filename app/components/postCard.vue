<script setup lang="ts">
import type { PostSummary } from '~/types/pushback'

const props = defineProps<{ post: PostSummary }>()

const toast = useToast()

// Show the average only once there are enough ratings to mean something
const MIN_RATINGS = 3
const hasRating = computed(() => props.post.ratingCount >= MIN_RATINGS)
const needsPushback = computed(() => props.post.pushbackCount === 0)

async function share() {
  const url = `${window.location.origin}/post/${props.post.id}`
  try {
    await navigator.clipboard.writeText(url)
    toast.add({ title: 'Link copied', icon: 'i-lucide-check', color: 'success' })
  } catch {
    toast.add({ title: 'Could not copy link', color: 'error' })
  }
}
</script>

<template>
  <article class="relative flex min-w-0 gap-3 px-4 py-4 transition hover:bg-elevated/50 sm:px-5">
    <!-- Avatar -->
    <NuxtLink :to="`/u/${post.author.username}`" class="relative z-10 shrink-0" :aria-label="`${post.author.name}'s profile`">
      <UAvatar :src="post.author.avatar" :alt="post.author.name" size="lg" />
    </NuxtLink>

    <!-- Content -->
    <div class="min-w-0 flex-1">
      <!-- Header line -->
      <div class="flex min-w-0 items-baseline gap-x-1.5 text-sm">
        <NuxtLink
          :to="`/u/${post.author.username}`"
          class="relative z-10 truncate font-semibold hover:underline"
        >
          {{ post.author.name }}
        </NuxtLink>
        <span class="truncate text-muted">@{{ post.author.username }}</span>
        <span class="shrink-0 text-muted">· {{ post.createdAt }}</span>
        <span class="ml-auto shrink-0 pl-2 text-xs font-medium text-primary">{{ post.topic }}</span>
      </div>

      <!-- Title (stretched link makes the whole row clickable) -->
      <h2 class="mt-1 text-base font-semibold leading-snug">
        <NuxtLink
          :to="`/post/${post.id}`"
          class="break-words [overflow-wrap:anywhere] after:absolute after:inset-0 after:content-['']"
        >
          {{ post.title }}
        </NuxtLink>
      </h2>

      <!-- Summary -->
      <p class="mt-1 line-clamp-3 break-words text-sm leading-relaxed text-muted [overflow-wrap:anywhere]">
        {{ post.about }}
      </p>

      <!-- Tags -->
      <div v-if="post.tags.length" class="relative z-10 mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-primary">
        <NuxtLink
          v-for="tag in post.tags.slice(0, 3)"
          :key="tag"
          :to="{ path: '/explore', query: { tag } }"
          class="hover:underline"
        >
          #{{ tag }}
        </NuxtLink>
      </div>

      <!-- Actions -->
      <div class="-ml-2 mt-2 flex items-center gap-1 text-sm text-muted">
        <NuxtLink
          :to="`/post/${post.id}#pushback`"
          class="relative z-10 flex items-center gap-1.5 rounded-full px-2 py-1.5 transition hover:bg-primary/10 hover:text-primary"
          :aria-label="`${post.pushbackCount} pushbacks`"
        >
          <UIcon name="i-lucide-swords" class="size-[18px]" />
          <span class="tabular-nums">{{ post.pushbackCount }}</span>
        </NuxtLink>

        <span
          v-if="hasRating"
          class="flex items-center gap-1.5 px-2 py-1.5"
          :aria-label="`Rated ${post.ratingAvg.toFixed(1)} out of 5 by ${post.ratingCount} people`"
        >
          <UIcon name="i-lucide-star" class="size-[18px] fill-current text-warning" />
          <span class="tabular-nums">{{ post.ratingAvg.toFixed(1) }}</span>
        </span>

        <UButton
          icon="i-lucide-share"
          size="sm"
          color="neutral"
          variant="ghost"
          aria-label="Copy link"
          class="relative z-10 rounded-full"
          @click="share"
        />

        <span v-if="needsPushback" class="ml-auto flex items-center gap-1.5 text-xs text-warning">
          <span class="size-1.5 rounded-full bg-current" />
          Needs pushback
        </span>
      </div>
    </div>
  </article>
</template>