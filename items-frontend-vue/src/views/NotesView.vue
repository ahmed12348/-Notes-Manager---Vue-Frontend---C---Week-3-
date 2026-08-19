<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
    <AppHeader />

    <main class="max-w-6xl mx-auto px-6 py-8">
      <div class="mb-8">
        <NoteForm
          :edit-id="editingId"
          :edit-data="editingId ? editData : undefined"
          :loading="formLoading"
          @submit="handleSubmit"
          @cancel="cancelEdit"
        />
      </div>

      <div v-if="loading" class="flex justify-center py-16">
        <div class="flex items-center gap-3 text-white/60">
          <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
          </svg>
          <span>Loading notes...</span>
        </div>
      </div>

      <div v-else-if="error" class="text-center py-16">
        <div class="inline-block backdrop-blur-xl bg-red-500/10 border border-red-500/20 rounded-2xl px-8 py-6">
          <p class="text-red-300">{{ error }}</p>
        </div>
      </div>

      <div v-else-if="notes.length === 0" class="text-center py-16">
        <div class="inline-block backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-8 py-10">
          <svg class="w-16 h-16 text-white/20 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p class="text-white/50 text-lg">No notes yet.</p>
          <p class="text-white/30 text-sm mt-1">Create your first note above!</p>
        </div>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <NoteCard
          v-for="note in notes"
          :key="note.id"
          :note="note"
          :is-editing="editingId === note.id"
          @edit="startEdit"
          @delete="removeNote"
          @save="saveEdit"
          @cancel-edit="cancelEdit"
        />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import notesService from '../services/notesService'
import AppHeader from '../components/AppHeader.vue'
import NoteCard from '../components/NoteCard.vue'
import NoteForm from '../components/NoteForm.vue'

interface Note {
  id: number
  title: string
  content: string
  createdAt: string
}

const notes = ref<Note[]>([])
const loading = ref(false)
const formLoading = ref(false)
const error = ref('')
const editingId = ref<number | null>(null)
const editData = ref<{ title: string; content: string }>({ title: '', content: '' })

async function fetchNotes() {
  loading.value = true
  error.value = ''
  try {
    const response = await notesService.getAll()
    notes.value = response.data
  } catch (err) {
    error.value = 'Failed to load notes. Is the API running?'
  } finally {
    loading.value = false
  }
}

async function handleSubmit(form: { title: string; content: string }) {
  formLoading.value = true
  error.value = ''
  try {
    if (editingId.value) {
      await notesService.update(editingId.value, form)
      editingId.value = null
    } else {
      await notesService.create(form)
    }
    fetchNotes()
  } catch (err) {
    error.value = editingId.value ? 'Failed to update note.' : 'Failed to add note.'
  } finally {
    formLoading.value = false
  }
}

function startEdit(note: Note) {
  editingId.value = note.id
  editData.value = { title: note.title, content: note.content }
}

function cancelEdit() {
  editingId.value = null
}

async function saveEdit(id: number, form: { title: string; content: string }) {
  formLoading.value = true
  error.value = ''
  try {
    await notesService.update(id, form)
    editingId.value = null
    fetchNotes()
  } catch (err) {
    error.value = 'Failed to update note.'
  } finally {
    formLoading.value = false
  }
}

async function removeNote(id: number) {
  error.value = ''
  try {
    await notesService.delete(id)
    fetchNotes()
  } catch (err) {
    error.value = 'Failed to delete note.'
  }
}

onMounted(fetchNotes)
</script>
