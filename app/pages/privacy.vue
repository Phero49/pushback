<script setup lang="ts">
definePageMeta({ layout: 'default' })
useSeoMeta({ title: 'Privacy · Pushback' })
</script>

<template>
  <div class="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
    <UCard>
      <div class="space-y-4">
        <div>
          <p class="text-sm font-medium text-primary">
            Privacy
          </p>
          <h1 class="mt-1 text-3xl font-bold">
            Your data stays yours
          </h1>
        </div>

        <p class="text-sm leading-relaxed text-muted">
          Pushback stores the information required to run your account, display posts, and keep discussion history accessible across devices.
        </p>
        <p class="text-sm leading-relaxed text-muted">
          We do not sell personal data. We use your data only to operate the service, maintain community safety, and improve the product experience.
        </p>
      </div>
    </UCard>
  </div>
</template>
