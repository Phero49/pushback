<script setup lang="ts">
definePageMeta({ layout: 'default' })
useSeoMeta({ title: 'Community guidelines · Pushback' })

const rules = [
  'Be specific about what fails in the reasoning, not just the conclusion you dislike.',
  'Share original context when a claim depends on missing information or a misleading premise.',
  'Attack weak logic, not people. Critique ideas without personal abuse.',
  'Use evidence and citations when they help the argument. If the evidence is weak, say so.'
]
</script>

<template>
  <div class="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
    <UCard>
      <div class="space-y-5">
        <div>
          <p class="text-sm font-medium text-primary">
            Community guidelines
          </p>
          <h1 class="mt-1 text-3xl font-bold">
            Keep discussion sharp and fair
          </h1>
        </div>

        <ul class="space-y-3 text-sm leading-relaxed text-muted">
          <li v-for="rule in rules" :key="rule" class="flex gap-3">
            <span class="mt-1 size-2 rounded-full bg-primary" />
            <span>{{ rule }}</span>
          </li>
        </ul>
      </div>
    </UCard>
  </div>
</template>
