<template>
  <div class="comment-section bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-8">
    <h3 class="text-2xl font-bold text-gray-900 mb-6">
      Komentar ({{ comments.length }})
    </h3>

    <!-- Comment List -->
    <div v-if="loading" class="text-center py-8">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      <p class="text-gray-500 mt-2">Memuat komentar...</p>
    </div>

    <div v-else-if="comments.length === 0" class="text-center py-8 text-gray-500">
      <svg class="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
      </svg>
      <p>Belum ada komentar. Jadilah yang pertama!</p>
    </div>

    <div v-else class="space-y-4 mb-8">
      <div v-for="comment in comments" :key="comment.id" 
           class="border-b border-gray-100 pb-4 last:border-0">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold flex-shrink-0">
            {{ comment.name.charAt(0).toUpperCase() }}
          </div>
          <div class="flex-1">
            <div class="flex items-center gap-2 mb-1">
              <h4 class="font-bold text-gray-900">{{ comment.name }}</h4>
              <span class="text-xs text-gray-400">{{ formatDate(comment.createdAt) }}</span>
            </div>
            <p class="text-gray-700 text-sm">{{ comment.content }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Comment Form -->
    <div class="border-t border-gray-200 pt-6">
      <h4 class="font-bold text-gray-900 mb-4">Tulis Komentar</h4>
      
      <form @submit.prevent="submitComment" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Nama</label>
          <input 
            v-model="form.name" 
            type="text" 
            required
            class="w-full border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            placeholder="Nama Anda"
          >
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input 
            v-model="form.email" 
            type="email" 
            required
            class="w-full border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            placeholder="email@example.com"
          >
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Komentar</label>
          <textarea 
            v-model="form.content" 
            required
            rows="4"
            class="w-full border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            placeholder="Tulis komentar Anda di sini..."
          ></textarea>
        </div>

        <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {{ error }}
        </div>

        <div v-if="success" class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
          Komentar berhasil dikirim! Menunggu moderasi admin.
        </div>

        <button 
          type="submit" 
          :disabled="submitting"
          class="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          <span v-if="submitting">Mengirim...</span>
          <span v-else>Kirim Komentar</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'


const props = defineProps<{
  postId: string
}>()

interface Comment {
  id: number
  name: string
  email: string
  content: string
  createdAt: string
}

const comments = ref<Comment[]>([])
const loading = ref(true)
const submitting = ref(false)
const error = ref('')
const success = ref(false)

const form = ref({
  name: '',
  email: '',
  content: ''
})

// Fetch comments
const fetchComments = async () => {
  try {
    loading.value = true
    const response = await fetch(`/api/comments/${props.postId}`)
    if (response.ok) {
      comments.value = await response.json()
    }
  } catch (err) {
    console.error('Failed to fetch comments:', err)
  } finally {
    loading.value = false
  }
}

// Submit comment
const submitComment = async () => {
  try {
    submitting.value = true
    error.value = ''
    success.value = false

    const response = await fetch('/api/comments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
      },
      body: JSON.stringify({
        ...form.value,
        postId: props.postId
      })
    })

    if (response.ok) {
      success.value = true
      form.value = { name: '', email: '', content: '' }
      // Refresh page (auto F5)
      setTimeout(() => {
        window.location.reload()
      }, 1500)
    } else {
      const data = await response.json()
      error.value = data.message || 'Gagal mengirim komentar'
    }
  } catch (err) {
    error.value = 'Terjadi kesalahan. Silakan coba lagi.'
  } finally {
    submitting.value = false
  }
}

// Format date
const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
}

onMounted(() => {
  fetchComments()
})
</script>
