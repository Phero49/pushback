<script setup lang="ts">
const route = useRoute()
const { completeEmailSignIn, firebaseConfigError } = useAuth()

const email = ref('')
const errorMessage = ref('')
const busy = ref(false)
const link = ref('')
const username = computed(() => typeof route.query.username === 'string' ? route.query.username : undefined)
const emailError = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'Enter the email address that received this link.')

async function completeSignIn() {
  errorMessage.value = ''
  if (emailError.value) {
    errorMessage.value = emailError.value
    return
  }

  busy.value = true
  try {
    await completeEmailSignIn(email.value, link.value, username.value)
    await navigateTo('/')
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Could not complete sign-in.'
  } finally {
    busy.value = false
  }
}

onMounted(async () => {
  link.value = window.location.href
  email.value = window.localStorage.getItem('pushback-signin-email') || ''
  if (email.value) await completeSignIn()
})

useSeoMeta({ title: 'Complete sign-in · Pushback' })
definePageMeta({ layout: 'default' })
</script>

<template>
  <div class="mx-auto flex min-h-[calc(100dvh-8rem)] w-full max-w-md items-center px-4 py-10 sm:px-6">
    <UCard class="w-full">
      <p class="text-sm font-medium text-primary">
        Passwordless sign-in
      </p>
      <h1 class="mt-1 text-2xl font-bold">
        Complete your sign-in
      </h1>

      <UAlert
        v-if="firebaseConfigError"
        class="mt-5"
        color="error"
        variant="subtle"
        title="Firebase setup required"
        :description="firebaseConfigError"
      />
      <form v-else class="mt-5 space-y-4" @submit.prevent="completeSignIn">
        <p class="text-sm leading-relaxed text-muted">
          Confirm the email address that received your secure sign-in link.
        </p>
        <UFormField label="Email address" :error="errorMessage || undefined">
          <UInput
            v-model="email"
            type="email"
            autocomplete="email"
            placeholder="you@example.com"
            icon="i-lucide-mail"
            class="w-full"
          />
        </UFormField>
        <UButton type="submit" block :loading="busy" :disabled="busy">
          Continue
        </UButton>
      </form>
    </UCard>
  </div>
</template>
