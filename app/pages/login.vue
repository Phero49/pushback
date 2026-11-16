<script setup lang="ts">
const { authReady, isLoggedIn, sendEmailSignInLink, signInWithGoogle, firebaseConfigError } = useAuth()
const email = ref('')
const submitted = ref(false)
const busy = ref(false)
const errorMessage = ref('')
const linkSent = ref(false)

const emailError = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'Enter a valid email address.')

watch([authReady, isLoggedIn], ([ready, loggedIn]) => {
  if (ready && loggedIn) navigateTo('/')
}, { immediate: true })

async function submit() {
  submitted.value = true
  if (emailError.value) return

  busy.value = true
  errorMessage.value = ''
  try {
    await sendEmailSignInLink(email.value)
    linkSent.value = true
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Could not send your sign-in link.'
  } finally {
    busy.value = false
  }
}

async function loginWithGoogle() {
  busy.value = true
  errorMessage.value = ''
  try {
    await signInWithGoogle()
    await navigateTo('/')
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Could not log in with Google.'
  } finally {
    busy.value = false
  }
}

useSeoMeta({ title: 'Log in · Pushback' })
definePageMeta({ layout: 'default' })
</script>

<template>
  <div class="mx-auto grid min-h-[calc(100dvh-8rem)] w-full max-w-5xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-16">
    <div class="hidden lg:block">
      <NuxtLink to="/" class="inline-flex items-center gap-2 text-sm font-semibold text-primary">
        <UIcon name="i-lucide-swords" class="size-5" />
        Pushback
      </NuxtLink>
      <h1 class="mt-8 max-w-lg text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
        Strong ideas get stronger when they're challenged.
      </h1>
      <p class="mt-4 max-w-md text-base leading-relaxed text-muted">
        Join thoughtful conversations that test the reasoning behind the claims.
      </p>
      <div class="mt-8 flex items-center gap-3 text-sm text-muted">
        <UIcon name="i-lucide-shield-check" class="size-5 text-primary" />
        A community for curious minds, not quick takes.
      </div>
    </div>

    <UCard class="w-full">
      <div class="mb-6">
        <p class="text-sm font-medium text-primary">
          Welcome back
        </p>
        <h2 class="mt-1 text-2xl font-bold">
          Log in to your account
        </h2>
        <p class="mt-2 text-sm text-muted">
          We'll email you a secure link. No password needed.
        </p>
      </div>

      <form class="space-y-5" novalidate @submit.prevent="submit">
        <UFormField label="Email address" :error="submitted ? emailError : undefined">
          <UInput
            v-model="email"
            type="email"
            autocomplete="email"
            placeholder="you@example.com"
            icon="i-lucide-mail"
            class="w-full"
          />
        </UFormField>

        <UButton type="submit" block size="lg" :loading="busy" :disabled="busy || !!firebaseConfigError">
          Email me a sign-in link
        </UButton>
      </form>

      <UAlert
        v-if="linkSent"
        class="mt-4"
        color="success"
        variant="subtle"
        title="Check your email"
        :description="`We sent a secure sign-in link to ${email}. Open it in this browser to continue.`"
      />
      <UAlert
        v-else-if="errorMessage || firebaseConfigError"
        class="mt-4"
        color="error"
        variant="subtle"
        :title="firebaseConfigError ? 'Firebase setup required' : 'Login failed'"
        :description="firebaseConfigError || errorMessage"
      />

      <div class="my-5 flex items-center gap-3 text-xs text-muted">
        <USeparator class="flex-1" />
        <span>OR</span>
        <USeparator class="flex-1" />
      </div>
      <UButton
        type="button"
        color="neutral"
        variant="outline"
        icon="i-simple-icons-google"
        block
        :loading="busy"
        :disabled="busy || !!firebaseConfigError"
        @click="loginWithGoogle"
      >
        Continue with Google
      </UButton>

      <p class="mt-6 text-center text-sm text-muted">
        Don't have an account?
        <NuxtLink to="/signup" class="font-semibold text-primary hover:underline">
          Sign up
        </NuxtLink>
      </p>
      <p class="mt-4 border-t border-default pt-4 text-center text-xs leading-relaxed text-muted">
        Firebase sends a passwordless sign-in link. Server session sync will be enabled when the API endpoint is implemented.
      </p>
    </UCard>
  </div>
</template>
