<script setup lang="ts">
const { user } = useAuth()

const form = reactive({
  name: user.value?.name ?? 'Demo User',
  username: user.value?.username ?? 'demo',
  email: 'demo@pushback.ai',
  bio: 'I break AI arguments and look for the weak spots.'
})

async function save() {
  user.value = {
    name: form.name,
    username: form.username,
    avatar: user.value?.avatar ?? 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
  }
}

useSeoMeta({ title: 'Settings · Pushback' })
definePageMeta({ layout: 'default' })
</script>

<template>
  <div class="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
    <div class="mb-6">
      <p class="text-sm font-medium text-primary">
        Settings
      </p>
      <h1 class="mt-1 text-3xl font-bold">
        Manage your account
      </h1>
    </div>

    <UCard>
      <form class="space-y-5" @submit.prevent="save">
        <div class="flex items-center gap-4">
          <UAvatar
            :src="user?.avatar"
            :alt="form.name"
            size="lg"
          />
          <div>
            <p class="font-medium">{{ form.name }}</p>
            <p class="text-sm text-muted">@{{ form.username }}</p>
          </div>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          <UFormField label="Display name">
            <UInput v-model="form.name" />
          </UFormField>

          <UFormField label="Username">
            <UInput v-model="form.username" />
          </UFormField>
        </div>

        <UFormField label="Email">
          <UInput v-model="form.email" type="email" />
        </UFormField>

        <UFormField label="Bio">
          <UTextarea v-model="form.bio" :rows="4" />
        </UFormField>

        <div class="space-y-3 rounded-xl border border-default bg-elevated/40 p-4">
          <div class="flex items-center justify-between gap-4">
            <div>
              <p class="font-medium">Email notifications</p>
              <p class="text-sm text-muted">When someone replies to your posts.</p>
            </div>
            <UCheckbox checked />
          </div>
          <div class="flex items-center justify-between gap-4">
            <div>
              <p class="font-medium">Show read receipts</p>
              <p class="text-sm text-muted">Let others know you saw a thread.</p>
            </div>
            <UCheckbox checked />
          </div>
        </div>

        <div class="flex justify-end">
          <UButton type="submit">
            Save changes
          </UButton>
        </div>
      </form>
    </UCard>
  </div>
</template>
