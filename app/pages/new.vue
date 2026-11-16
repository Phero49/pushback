<script setup lang="ts">
import type { ImportedChat } from '~/composables/useChatImport'

const { isLoggedIn } = useAuth()
const toast = useToast()

useSeoMeta({ title: 'New post · Pushback' })

const TOPICS = ['Philosophy', 'Ethics', 'Politics', 'Science', 'Religion', 'Economics', 'Technology', 'Other']

// Form state
const link = ref('')
const status = ref<'idle' | 'loading' | 'done' | 'error'>('idle')
const chat = ref<ImportedChat | null>(null)
const metaFound = ref(false)
const title = ref('')
const topic = ref<string | undefined>()
const tags = ref<string[]>([])
const about = ref('')
const conclusion = ref('')
const includeComment = ref(false)
const comment = ref('')
const submitted = ref(false)
const submitting = ref(false)

const provider = computed(() => detectProvider(link.value))
const linkError = computed(() =>
  link.value && !provider.value
    ? 'Paste a public share link from ChatGPT, DeepSeek, Claude, Qwen or Gemini.'
    : ''
)

// Reset the import if the link changes
watch(link, () => {
  if (status.value !== 'idle') {
    status.value = 'idle'
    chat.value = null
    metaFound.value = false
    tags.value = []
    about.value = ''
    conclusion.value = ''
  }
})

async function copyPrompt() {
  try {
    await navigator.clipboard.writeText(SUMMARY_PROMPT)
    toast.add({
      title: 'Prompt copied',
      description: 'Paste it into your chat and wait for the reply, then create your share link.',
      icon: 'i-lucide-check',
      color: 'success'
    })
  } catch {
    toast.add({ title: 'Could not copy', description: 'Select the prompt text and copy it manually.', color: 'error' })
  }
}

async function runImport() {
  if (!provider.value) return
  status.value = 'loading'
  try {
    const result = await importChat(link.value.trim())
    const { meta, messages } = extractMeta(result.messages)

    chat.value = { title: result.title, messages }
    title.value = result.title
    metaFound.value = !!meta
    if (meta) {
      tags.value = meta.tags
      about.value = meta.about
      conclusion.value = meta.conclusion
    }
    status.value = 'done'
  } catch {
    status.value = 'error'
  }
}

// Validation
const errors = computed(() => ({
  link: !provider.value ? 'A supported share link is required' : '',
  chat: status.value !== 'done' ? 'Import the chat first' : '',
  title: title.value.trim().length < 5 ? 'Give your post a title (5+ characters)' : '',
  topic: !topic.value ? 'Pick a topic' : '',
  tags: tags.value.length < 1 ? 'Add at least one tag' : '',
  about: about.value.trim().length < 10 ? 'Describe what the chat is about' : '',
  conclusion: conclusion.value.trim().length < 10 ? 'Describe the conclusion' : '',
  comment: includeComment.value && comment.value.trim().length < 20 ? 'Your first comment needs at least a couple of sentences' : ''
}))
const isValid = computed(() => Object.values(errors.value).every(e => !e))
const show = (key: keyof typeof errors.value) => (submitted.value ? errors.value[key] : '')

async function submit() {
  submitted.value = true
  if (!isValid.value) {
    toast.add({ title: 'Fix the highlighted fields first', color: 'error' })
    return
  }
  submitting.value = true

  // DUMMY: replace with your real API call
  const payload = {
    sourceUrl: link.value.trim(),
    provider: provider.value?.id,
    title: title.value.trim(),
    topic: topic.value,
    tags: tags.value,
    about: about.value.trim(),
    conclusion: conclusion.value.trim(),
    messages: chat.value?.messages,
    firstComment: includeComment.value ? comment.value.trim() : null
  }
  console.log('New post payload', payload)
  await new Promise(r => setTimeout(r, 600))

  toast.add({ title: 'Post published', icon: 'i-lucide-check', color: 'success' })
  await navigateTo(`/post/${crypto.randomUUID()}`)
}
</script>

<template>
  <div class="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6">
    <!-- Logged out -->
    <UCard v-if="!isLoggedIn">
      <div class="flex flex-col items-center gap-3 text-center">
        <h1 class="text-xl font-bold">
          Log in to post
        </h1>
        <p class="text-sm text-muted">
          You need an account to share a chat for pushback.
        </p>
        <div class="flex gap-2">
          <UButton
            label="Log in"
            to="/login"
          />
          <UButton
            label="Sign up"
            to="/signup"
            color="neutral"
            variant="outline"
          />
        </div>
      </div>
    </UCard>

    <form
      v-else
      class="flex min-w-0 flex-col gap-6"
      novalidate
      @submit.prevent="submit"
    >
      <div>
        <h1 class="text-2xl font-bold sm:text-3xl">
          Share a chat for pushback
        </h1>
        <p class="mt-1 text-sm text-muted">
          Import an AI conversation and let real people find the holes in it.
        </p>
      </div>

      <!-- Step 1: prompt -->
      <UCard>
        <template #header>
          <h2 class="font-semibold">
            1. Get your tags and summary
          </h2>
          <p class="text-sm text-muted">
            Do this inside the chat you want to share, <strong>before</strong> you create the share link.
          </p>
        </template>

        <div class="flex min-w-0 flex-col gap-4">
          <ol class="list-decimal space-y-1 pl-5 text-sm text-muted">
            <li>Copy the prompt below.</li>
            <li>Paste it into your chat and send it.</li>
            <li>Wait for the AI to reply in the format.</li>
            <li>Then create the public share link and paste it in step 2.</li>
          </ol>

          <div class="min-w-0 rounded-lg border border-default bg-elevated p-3">
            <pre class="whitespace-pre-wrap text-xs leading-relaxed text-muted [overflow-wrap:anywhere]">{{ SUMMARY_PROMPT }}</pre>
            <UButton
              type="button"
              label="Copy prompt"
              icon="i-lucide-copy"
              size="sm"
              class="mt-3"
              @click="copyPrompt"
            />
          </div>
        </div>
      </UCard>

      <!-- Step 2: link -->
      <UCard>
        <template #header>
          <h2 class="font-semibold">
            2. Paste your share link
          </h2>
          <p class="text-sm text-muted">
            Create the link after the AI replies. A share link is a snapshot, so anything added later won't be included.
          </p>
        </template>

        <div class="flex min-w-0 flex-col gap-3">
          <UFormField
            label="Public share link"
            :error="linkError || show('link')"
            help="Works with ChatGPT, DeepSeek, Claude, Qwen and Gemini."
          >
            <UInput
              v-model="link"
              type="url"
              class="w-full"
              placeholder="https://chatgpt.com/share/..."
              icon="i-lucide-link"
              :color="linkError ? 'error' : undefined"
            />
          </UFormField>

          <div class="flex flex-wrap items-center justify-between gap-2">
            <UBadge
              v-if="provider"
              :label="`${provider.name} link detected`"
              :icon="provider.icon"
              color="success"
              variant="subtle"
            />
            <span v-else />

            <UButton
              type="button"
              label="Import chat"
              icon="i-lucide-download"
              :loading="status === 'loading'"
              :disabled="!provider"
              @click="runImport"
            />
          </div>

          <UAlert
            v-if="status === 'error'"
            color="error"
            variant="subtle"
            icon="i-lucide-triangle-alert"
            title="Could not import that chat"
            description="Make sure the link is public and try again."
          />
          <p
            v-if="show('chat')"
            class="text-sm text-error"
          >
            {{ show('chat') }}
          </p>
        </div>
      </UCard>

      <!-- Step 3: review -->
      <UCard v-if="chat">
        <template #header>
          <h2 class="font-semibold">
            3. Review your post
          </h2>
        </template>

        <div class="flex min-w-0 flex-col gap-4">
          <UAlert
            v-if="metaFound"
            color="success"
            variant="subtle"
            icon="i-lucide-circle-check"
            title="Tags and summary found in your chat"
            description="We filled them in below and removed the prompt and reply from the conversation. Edit anything that looks off."
          />
          <UAlert
            v-else
            color="warning"
            variant="subtle"
            icon="i-lucide-triangle-alert"
            title="No tags or summary found in this chat"
            description="Did you share the link before the AI replied to the prompt? Run the prompt in your chat, create a fresh share link and import again, or fill the fields below by hand."
          />

          <UFormField
            label="Post title"
            :error="show('title')"
          >
            <UInput
              v-model="title"
              class="w-full"
            />
          </UFormField>

          <UFormField
            label="Topic"
            :error="show('topic')"
          >
            <USelect
              v-model="topic"
              :items="TOPICS"
              placeholder="Choose a topic"
              class="w-full"
            />
          </UFormField>

          <UFormField
            label="Tags"
            :error="show('tags')"
            help="Press Enter after each tag. Up to 8."
          >
            <UInputTags
              v-model="tags"
              :max-length="8"
              class="w-full"
              placeholder="e.g. free-will"
            />
          </UFormField>

          <UFormField
            label="What is this chat about?"
            :error="show('about')"
          >
            <UTextarea
              v-model="about"
              :rows="2"
              autoresize
              class="w-full"
            />
          </UFormField>

          <UFormField
            label="What did it conclude?"
            :error="show('conclusion')"
          >
            <UTextarea
              v-model="conclusion"
              :rows="2"
              autoresize
              class="w-full"
            />
          </UFormField>

          <USeparator />

          <div>
            <h3 class="mb-2 text-sm font-medium">
              Chat preview
            </h3>
            <UAlert
              class="mb-3"
              color="warning"
              variant="subtle"
              icon="i-lucide-shield-alert"
              title="Check for personal details"
              description="Chats can contain names, emails or private information. Make sure you are happy for this to be public."
            />
            <div class="max-h-96 min-w-0 overflow-y-auto pr-1">
              <ChatViewer :messages="chat.messages" />
            </div>
          </div>
        </div>
      </UCard>

      <!-- Step 4: first comment -->
      <UCard v-if="chat">
        <template #header>
          <h2 class="font-semibold">
            4. First comment (optional)
          </h2>
        </template>

        <div class="flex min-w-0 flex-col gap-3">
          <USwitch
            v-model="includeComment"
            label="Add a first comment"
            description="Tell people where you want them to push, or which step you are least sure about."
          />

          <UFormField
            v-if="includeComment"
            :error="show('comment')"
          >
            <UTextarea
              v-model="comment"
              :rows="4"
              autoresize
              class="w-full"
              placeholder="I think this argument is airtight. Find the premise that fails, if there is one."
            />
          </UFormField>
        </div>
      </UCard>

      <!-- Submit -->
      <div
        v-if="chat"
        class="flex justify-end gap-2"
      >
        <UButton
          type="button"
          label="Cancel"
          color="neutral"
          variant="ghost"
          to="/"
        />
        <UButton
          type="submit"
          label="Publish"
          icon="i-lucide-send"
          :loading="submitting"
        />
      </div>
    </form>
  </div>
</template>
