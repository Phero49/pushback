<script setup lang="ts">
useSeoMeta({ title: 'Notifications · Pushback' })
definePageMeta({ layout: 'default' })

const notifications = [
  { id: 1, user: 'Evelyn', action: 'rated your post “AI alignment is a trap.”', time: '2m ago', kind: 'rating' },
  { id: 2, user: 'Alex', action: 'left a pushback on your thread about language models.', time: '17m ago', kind: 'reply' },
  { id: 3, user: 'Mike', action: 'mentioned you in a discussion about scientific methods.', time: '1h ago', kind: 'mention' },
  { id: 4, user: 'Sam', action: 'followed you and started tracking your debates.', time: '1d ago', kind: 'follow' }
]
</script>

<template>
  <div class="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
    <div class="mb-6">
      <p class="text-sm font-medium text-primary">
        Alerts
      </p>
      <h1 class="mt-1 text-3xl font-bold">
        Notifications
      </h1>
    </div>

    <div class="space-y-3">
      <UCard v-for="item in notifications" :key="item.id">
        <div class="flex items-start justify-between gap-4">
          <div class="flex items-start gap-3">
            <div class="mt-0.5 inline-flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
              <UIcon :name="item.kind === 'rating' ? 'i-lucide-star' : item.kind === 'reply' ? 'i-lucide-message-square' : item.kind === 'mention' ? 'i-lucide-at-sign' : 'i-lucide-user-plus'" class="size-4" />
            </div>
            <div>
              <p class="text-sm">
                <span class="font-semibold">{{ item.user }}</span>
                {{ item.action }}
              </p>
              <p class="mt-1 text-xs text-muted">
                {{ item.time }}
              </p>
            </div>
          </div>
        </div>
      </UCard>
    </div>
  </div>
</template>
