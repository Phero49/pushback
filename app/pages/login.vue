<script setup lang="ts">
const { user, isLoggedIn } = useAuth()
const email = ref('demo@pushback.ai')
const password = ref('pushback')

if (isLoggedIn.value) {
  await navigateTo('/')
}

async function submit() {
  user.value = {
    name: 'Demo User',
    username: 'demo',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  }
  await navigateTo('/')
}

useSeoMeta({ title: 'Log in · Pushback' })
definePageMeta({ layout: 'default' })
</script>

<template>
  <div class="mx-auto flex w-full max-w-md items-center justify-center px-4 py-12 sm:px-6">
    <UCard class="w-full">
      <div class="mb-6 text-center">
        <p class="text-sm font-medium text-primary">
          Welcome back
        </p>
        <h1 class="mt-1 text-2xl font-bold">
          Log in to Pushback
        </h1>
      </div>

      <form class="space-y-4" @submit.prevent="submit">
        <UFormField label="Email address">
          <UInput v-model="email" type="email" placeholder="you@example.com" />
        </UFormField>

        <UFormField label="Password">
          <UInput v-model="password" type="password" placeholder="••••••••" />
        </UFormField>

        <div class="flex items-center justify-between text-sm">
          <label class="flex items-center gap-2 text-muted">
            <UCheckbox />
            Remember me
          </label>
          <NuxtLink to="/signup" class="text-primary hover:underline">
            Need an account?
          </NuxtLink>
        </div>

        <UButton type="submit" block>
          Sign in
        </UButton>
      </form>
    </UCard>
  </div>
</template>
