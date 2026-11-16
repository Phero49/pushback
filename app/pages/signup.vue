<script setup lang="ts">
const { user } = useAuth()

async function submit() {
  user.value = {
    name: 'Demo User',
    username: 'demo',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  }
  await navigateTo('/')
}

useSeoMeta({ title: 'Sign up · Pushback' })
definePageMeta({ layout: 'default' })
</script>

<template>
  <div class="mx-auto flex w-full max-w-md items-center justify-center px-4 py-12 sm:px-6">
    <UCard class="w-full">
      <div class="mb-6 text-center">
        <p class="text-sm font-medium text-primary">
          Join the conversation
        </p>
        <h1 class="mt-1 text-2xl font-bold">
          Create your account
        </h1>
      </div>

      <form class="space-y-4" @submit.prevent="submit">
        <UFormField label="Full name">
          <UInput placeholder="Jamie Lee" />
        </UFormField>

        <UFormField label="Username">
          <UInput placeholder="jamie" />
        </UFormField>

        <UFormField label="Email address">
          <UInput type="email" placeholder="you@example.com" />
        </UFormField>

        <UFormField label="Password">
          <UInput type="password" placeholder="Create a password" />
        </UFormField>

        <UButton type="submit" block>
          Create account
        </UButton>
      </form>
    </UCard>
  </div>
</template>
