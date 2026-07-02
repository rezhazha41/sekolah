import '../css/app.css'
import { createApp } from 'vue'
import CommentSection from './components/CommentSection.vue'

// Find the mount point
document.addEventListener('DOMContentLoaded', () => {
    console.log('App.js loaded, checking for mount point...')
    const commentApp = document.getElementById('vue-comment-app')

    if (commentApp) {
        console.log('Mount point found!', commentApp.dataset)
        // Get props from data attributes
        const postIdStr = commentApp.dataset.postId

        if (postIdStr && postIdStr.trim().length > 0) {
            console.log('Mounting Vue app now with UUID:', postIdStr)
            createApp(CommentSection, { postId: postIdStr }).mount('#vue-comment-app')
            console.log('Vue app mounted!')
        } else {
            console.error('No data-post-id found or empty')
        }
    }
})
