<template>
  <div class="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-xl">
    <h2 class="text-lg font-semibold text-white mb-4 flex items-center gap-2">
      <svg class="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
      </svg>
      {{ editId ? 'Edit Note' : 'New Note' }}
    </h2>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <input
        v-model="form.title"
        type="text"
        required
        placeholder="Note title"
        class="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
      />

      <textarea
        v-model="form.content"
        rows="3"
        required
        placeholder="Write your note here..."
        class="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 resize-none"
      ></textarea>

      <div class="flex gap-3">
        <button
          type="submit"
          :disabled="loading"
          class="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 disabled:opacity-50 shadow-lg hover:shadow-purple-500/25"
        >
          <span v-if="loading" class="flex items-center justify-center gap-2">
            <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
            </svg>
            Saving...
          </span>
          <span v-else>{{ editId ? 'Update Note' : 'Add Note' }}</span>
        </button>
        <button
          v-if="editId"
          type="button"
          @click="handleCancel"
          class="px-6 py-3 bg-white/10 text-white/70 font-medium rounded-xl hover:bg-white/20 transition-all duration-300"
        >
          Cancel
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  editId: number | null
  editData?: { title: string; content: string }
  loading: boolean
}>()

const emit = defineEmits<{
  submit: [form: { title: string; content: string }]
  cancel: []
}>()

const form = ref({ title: '', content: '' })

watch(() => props.editId, (id) => {
  if (id && props.editData) {
    form.value = { ...props.editData }
  } else {
    form.value = { title: '', content: '' }
  }
}, { immediate: true })

watch(() => props.editData, (data) => {
  if (data && props.editId) {
    form.value = { ...data }
  }
})

function handleSubmit() {
  emit('submit', { ...form.value })
  if (!props.editId) {
    form.value = { title: '', content: '' }
  }
}

function handleCancel() {
  form.value = { title: '', content: '' }
  emit('cancel')
}
</script>
