<script setup lang="ts">
import type { NavigationMenuItem, DropdownMenuItem } from '@nuxt/ui'

const { user, unread, isLoggedIn, logout } = useAuth()

const links = computed<NavigationMenuItem[]>(() => [
  { label: 'Home', icon: 'i-lucide-house', to: '/' },
  { label: 'Explore', icon: 'i-lucide-compass', to: '/explore' },
  { label: 'Topics', icon: 'i-lucide-tags', to: '/topics' },
  { label: 'Following', icon: 'i-lucide-bookmark-check', to: '/following' }
])

const userMenu = computed<DropdownMenuItem[][]>(() => [
  [
    {
      label: user.value?.name ?? '',
      description: `@${user.value?.username ?? ''}`,
      type: 'label'
    }
  ],
  [
    {
      label: 'Profile',
      icon: 'i-lucide-user',
      to: `/u/${user.value?.username}`
    },
    { label: 'Settings', icon: 'i-lucide-settings', to: '/settings' },
    {
      label: 'Community guidelines',
      icon: 'i-lucide-scale',
      to: '/guidelines'
    }
  ],
  [
    {
      label: 'Log out',
      icon: 'i-lucide-log-out',
      color: 'error',
      onSelect: logout
    }
  ]
])

const footerLinks = [
  { label: 'About', to: '/about' },
  { label: 'Guidelines', to: '/guidelines' },
  { label: 'Terms', to: '/terms' },
  { label: 'Privacy', to: '/privacy' }
]

const mobileTabs = computed(() => [
  { label: 'Home', icon: 'i-lucide-house', to: '/' },
  { label: 'Explore', icon: 'i-lucide-compass', to: '/explore' },
  {
    label: 'New',
    icon: 'i-lucide-plus',
    to: isLoggedIn.value ? '/new' : '/login'
  },
  {
    label: 'Alerts',
    icon: 'i-lucide-bell',
    to: isLoggedIn.value ? '/notifications' : '/login'
  },
  {
    label: 'Me',
    icon: 'i-lucide-user',
    to: isLoggedIn.value ? `/u/${user.value?.username}` : '/login'
  }
])
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <UHeader
      title="Pushback"
      to="/"
    >
      <UNavigationMenu :items="links" />

      <template #right>
        <UColorModeButton />

        <template v-if="isLoggedIn">
          <UButton
            label="New post"
            icon="i-lucide-plus"
            to="/new"
            class="hidden sm:inline-flex"
          />

          <UChip
            :show="unread > 0"
            :text="unread"
            size="xl"
            color="error"
            inset
          >
            <UButton
              icon="i-lucide-bell"
              color="neutral"
              variant="ghost"
              to="/notifications"
              aria-label="Notifications"
            />
          </UChip>

          <UDropdownMenu
            :items="userMenu"
            :content="{ align: 'end' }"
          >
            <UButton
              color="neutral"
              variant="ghost"
              class="p-1"
              aria-label="Account menu"
            >
              <UAvatar
                :src="user?.avatar"
                :alt="user?.name"
                size="sm"
              />
            </UButton>
          </UDropdownMenu>
        </template>

        <template v-else>
          <UButton
            label="Log in"
            color="neutral"
            variant="ghost"
            to="/login"
          />
          <UButton
            label="Sign up"
            to="/signup"
          />
        </template>
      </template>

      <!-- Mobile slideover menu -->
      <template #body>
        <UNavigationMenu
          :items="links"
          orientation="vertical"
          class="-mx-2.5"
        />
        <USeparator class="my-4" />
        <div
          v-if="isLoggedIn"
          class="flex flex-col gap-2"
        >
          <UButton
            label="New post"
            icon="i-lucide-plus"
            to="/new"
            block
          />
          <UButton
            label="Settings"
            icon="i-lucide-settings"
            to="/settings"
            color="neutral"
            variant="ghost"
            block
          />
          <UButton
            label="Log out"
            icon="i-lucide-log-out"
            color="error"
            variant="ghost"
            block
            @click="logout"
          />
        </div>
        <div
          v-else
          class="flex flex-col gap-2"
        >
          <UButton
            label="Sign up"
            to="/signup"
            block
          />
          <UButton
            label="Log in"
            to="/login"
            color="neutral"
            variant="outline"
            block
          />
        </div>
      </template>
    </UHeader>

    <UMain class="flex-1 pb-16 lg:pb-0">
      <slot />
    </UMain>

    <UFooter class="hidden lg:block">
      <template #left>
        <p class="text-sm text-muted">
          Pushback · AI agrees with you. People don't.
        </p>
      </template>
      <UNavigationMenu
        :items="footerLinks"
        variant="link"
      />
    </UFooter>

    <!-- Mobile bottom bar -->
    <nav
      class="fixed inset-x-0 bottom-0 z-50 border-t border-default bg-default/90 backdrop-blur lg:hidden"
      aria-label="Primary"
    >
      <ul class="grid grid-cols-5">
        <li
          v-for="tab in mobileTabs"
          :key="tab.label"
        >
          <NuxtLink
            :to="tab.to"
            class="flex flex-col items-center gap-0.5 py-2 text-xs text-muted"
            active-class="text-primary"
          >
            <UIcon
              :name="tab.icon"
              class="size-5"
            />
            {{ tab.label }}
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </div>
</template>
