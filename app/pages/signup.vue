<script setup lang="ts">
const { authReady, isLoggedIn, sendEmailSignInLink, signInWithGoogle, firebaseConfigError } = useAuth()
const form = reactive({
  username: '',
  email: ''
})
const submitted = ref(false)
const agreedToTerms = ref(false)
const busy = ref(false)
const errorMessage = ref('')
const linkSent = ref(false)

const errors = computed(() => ({
  username: /^[a-zA-Z0-9_]{3,20}$/.test(form.username) ? '' : 'Use 3–20 letters, numbers, or underscores.',
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ? '' : 'Enter a valid email address.',
  terms: agreedToTerms.value ? '' : 'Please accept the Terms and Privacy Policy.'
}))

watch([authReady, isLoggedIn], ([ready, loggedIn]) => {
  if (ready && loggedIn) navigateTo('/')
}, { immediate: true })

async function submit() {
  submitted.value = true
  if (Object.values(errors.value).some(Boolean)) return

  busy.value = true
  errorMessage.value = ''
  try {
    await sendEmailSignInLink(form.email, form.username)
    linkSent.value = true
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Could not create your account.'
  } finally {
    busy.value = false
  }
}

async function startGoogleSignUp() {
  submitted.value = true
  if (errors.value.username || errors.value.terms) return

  busy.value = true
  errorMessage.value = ''
  try {
    await signInWithGoogle(form.username)
    await navigateTo('/')
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Could not sign up with Google.'
  } finally {
    busy.value = false
  }
}

useSeoMeta({ title: 'Sign up · Pushback' })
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
        Don't just agree. Find out if the argument holds up.
      </h1>
      <p class="mt-4 max-w-md text-base leading-relaxed text-muted">
        Create an account to follow sharp thinkers, explore topics, and bring your own ideas to the table.
      </p>
      <div class="mt-8 flex items-center gap-3 text-sm text-muted">
        <UIcon name="i-lucide-messages-square" class="size-5 text-primary" />
        Better questions make better conversations.
      </div>
    </div>

    <UCard class="w-full">
      <div class="mb-6">
        <p class="text-sm font-medium text-primary">
          Join the conversation
        </p>
        <h2 class="mt-1 text-2xl font-bold">
          Create your account
        </h2>
        <p class="mt-2 text-sm text-muted">
          It only takes a minute to get started.
        </p>
      </div>

      <form class="space-y-4" novalidate @submit.prevent="submit">
        <UFormField label="Username" :error="submitted ? errors.username : undefined">
          <UInput v-model="form.username" autocomplete="username" placeholder="jamie" icon="i-lucide-at-sign" class="w-full" />
        </UFormField>

        <UFormField label="Email address" :error="submitted ? errors.email : undefined">
          <UInput v-model="form.email" type="email" autocomplete="email" placeholder="you@example.com" icon="i-lucide-mail" class="w-full" />
        </UFormField>

        <label class="flex items-start gap-2 text-sm text-muted">
          <UCheckbox v-model="agreedToTerms" class="mt-0.5" />
          <span>
            I agree to the
            <NuxtLink to="/terms" class="font-medium text-primary hover:underline">Terms</NuxtLink>
            and
            <NuxtLink to="/privacy" class="font-medium text-primary hover:underline">Privacy Policy</NuxtLink>.
            <span v-if="submitted && errors.terms" class="mt-1 block text-error">{{ errors.terms }}</span>
          </span>
        </label>

        <UButton type="submit" block size="lg" :loading="busy" :disabled="busy || !!firebaseConfigError">
          Email me a sign-up link
        </UButton>
      </form>

      <UAlert
        v-if="linkSent"
        class="mt-4"
        color="success"
        variant="subtle"
        title="Check your email"
        :description="`We sent a secure sign-in link to ${form.email}. Open it in this browser to finish creating your account.`"
      />
      <UAlert
        v-else-if="errorMessage || firebaseConfigError"
        class="mt-4"
        color="error"
        variant="subtle"
        :title="firebaseConfigError ? 'Firebase setup required' : 'Sign-up failed'"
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
        @click="startGoogleSignUp"
      >
        Sign up with Google
      </UButton>

      <p class="mt-6 text-center text-sm text-muted">
        Already have an account?
        <NuxtLink to="/login" class="font-semibold text-primary hover:underline">
          Log in
        </NuxtLink>
      </p>
      <p class="mt-4 border-t border-default pt-4 text-center text-xs leading-relaxed text-muted">
        Firebase sends a passwordless sign-in link. Server session sync will be enabled when the API endpoint is implemented.
      </p>
    </UCard>
  </div>
</template>
