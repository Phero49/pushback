<script setup lang="ts">
const emit = defineEmits<{
  submit: [payload: { value: number, reason: string }]
}>()

const LABELS = ['Falls apart', 'Weak', 'Shaky', 'Decent', 'Strong', 'Airtight']

const value = ref<number | null>(null)
const hover = ref<number | null>(null)
const reason = ref('')
const error = ref('')
const done = ref(false)

const shown = computed(() => hover.value ?? value.value ?? 0)
const needsReason = computed(() => value.value === 0)

function pick(n: number) {
  value.value = n
  error.value = ''
}

function onSubmit() {
  if (value.value === null) {
    error.value = 'Pick a rating from 0 to 5.'
    return
  }
  if (needsReason.value && reason.value.trim().length < 10) {
    error.value = 'A rating of 0 needs a reason (at least a sentence).'
    return
  }
  error.value = ''
  emit('submit', { value: value.value, reason: reason.value.trim() })
  done.value = true
}
</script>

<template>
  <UCard>
    <template #header>
      <h2 class="font-semibold">
        Rate the reasoning
      </h2>
      <p class="text-sm text-muted">
        Rate how well the argument holds up, not whether you agree with the conclusion.
      </p>
    </template>

    <div
      v-if="done"
      class="flex flex-col items-start gap-2"
    >
      <p class="text-sm">
        You rated this <strong>{{ value }} / 5</strong>. Thanks.
      </p>
      <UButton
        label="Change rating"
        size="xs"
        color="neutral"
        variant="ghost"
        @click="done = false"
      />
    </div>

    <form
      v-else
      class="flex flex-col gap-3"
      @submit.prevent="onSubmit"
    >
      <div class="flex flex-wrap items-center gap-2">
        <!-- Zero -->
        <UButton
          type="button"
          label="0"
          size="sm"
          :color="value === 0 ? 'error' : 'neutral'"
          :variant="value === 0 ? 'soft' : 'outline'"
          aria-label="Rate 0 out of 5"
          @click="pick(0)"
        />

        <!-- Stars -->
        <div
          class="flex items-center"
          role="radiogroup"
          aria-label="Rating from 1 to 5"
          @mouseleave="hover = null"
        >
          <button
            v-for="n in 5"
            :key="n"
            type="button"
            role="radio"
            :aria-checked="value === n"
            :aria-label="`${n} out of 5`"
            class="p-0.5"
            @mouseenter="hover = n"
            @focus="hover = n"
            @blur="hover = null"
            @click="pick(n)"
          >
            <UIcon
              name="i-lucide-star"
              class="size-7 transition"
              :class="n <= shown && shown > 0 ? 'fill-current text-warning' : 'text-muted'"
            />
          </button>
        </div>

        <span class="text-sm text-muted">
          {{ value !== null || hover !== null ? `${shown} / 5 · ${LABELS[shown]}` : 'Choose a rating' }}
        </span>
      </div>

      <UFormField
        v-if="value !== null"
        :label="needsReason ? 'Why 0? (required)' : 'Reason (optional)'"
        :error="error"
      >
        <UTextarea
          v-model="reason"
          :rows="3"
          autoresize
          class="w-full"
          :placeholder="needsReason
            ? 'Say what fails: a false premise, circular logic, the AI only agreeing...'
            : 'Anything the poster should know?'"
        />
      </UFormField>
      <p
        v-else-if="error"
        class="text-sm text-error"
      >
        {{ error }}
      </p>

      <div class="flex justify-end">
        <UButton
          type="submit"
          label="Submit rating"
          icon="i-lucide-send"
        />
      </div>
    </form>
  </UCard>
</template>
