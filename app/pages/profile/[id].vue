<script setup lang="ts">
const route = useRoute()
await navigateTo(`/u/${route.params.id}`)
definePageMeta({ layout: 'default' })
</script>

<template>
  <div />
</template>
