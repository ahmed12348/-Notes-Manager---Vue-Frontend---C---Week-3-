<template>
  <div class="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 shadow-xl hover:shadow-2xl hover:bg-white/15 transition-all duration-300 group">
    <div v-if="isEditing" class="space-y-3">
      <input
        v-model="editForm.title"
        class="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
        placeholder="Title"
      />
      <textarea
        v-model="editForm.content"
        rows="3"
        class="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none"
        placeholder="Content"
      ></textarea>
      <div class="flex gap-2">
        <button
          @click="$emit('save', note.id, editForm)"
          class="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-medium rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300 shadow-lg"
        >
          Save
        </button>
        <button
          @click="$emit('cancelEdit')"
          class="px-4 py-2 bg-white/10 text-white/70 text-sm font-medium rounded-xl hover:bg-white/20 transition-all duration-300"
        >
          Cancel
        </button>
      </div>
    </div>

    <div v-else>
      <div class="flex items-start justify-between mb-3">
        <h3 class="text-lg font-semibold text-white leading-tight">{{ note.title }}</h3>
        <div class="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            @click="$emit('edit', note)"
            class="p-2 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-all"
            title="Edit"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            @click="$emit('delete', note.id)"
            class="p-2 rounded-lg hover:bg-red-500/20 text-white/60 hover:text-red-400 transition-all"
            title="Delete"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      <p class="text-white/70 text-sm leading-relaxed mb-3 whitespace-pre-wrap">{{ note.content }}</p>

      <div class="flex items-center gap-2 text-white/40 text-xs">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>{{ formatDate(note.createdAt) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

interface Note {
  id: number
  title: string
  content: string
  createdAt: string
}

const props = defineProps<{
  note: Note
  isEditing: boolean
}>()

defineEmits<{
  edit: [note: Note]
  delete: [id: number]
  save: [id: number, form: { title: string; content: string }]
  cancelEdit: []
}>()

const editForm = ref({ title: '', content: '' })

watch(() => props.isEditing, (editing) => {
  if (editing) {
    editForm.value = { title: props.note.title, content: props.note.content }
  }
})

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
</script>
