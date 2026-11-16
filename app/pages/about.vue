<script setup lang="ts">
definePageMeta({ layout: 'default' })
useSeoMeta({ title: 'About · Pushback' })
</script>

<template>
  <div class="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
    <UCard>
      <div class="space-y-5">
        <div>
          <p class="text-sm font-medium text-primary">
            About
          </p>
          <h1 class="mt-1 text-3xl font-bold">
            Pushback makes weak reasoning visible.
          </h1>
        </div>

        <p class="text-base leading-relaxed text-muted">
          Pushback is a community for testing the ideas people share with AI. Instead of debating whether someone agrees with the conclusion, we rate how well the reasoning actually holds up.
        </p>

        <p class="text-base leading-relaxed text-muted">
          Every post asks: what are the assumptions, what are the missing facts, and where does the argument break down? That gives people a clearer signal than simple agreement or disagreement.
        </p>
      </div>
    </UCard>
  </div>
</template>
