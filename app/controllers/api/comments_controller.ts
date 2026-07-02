import type { HttpContext } from '@adonisjs/core/http'
import Comment from '#models/comment'

export default class CommentsController {
    /**
     * Fetch comments for a specific post (approved only for public)
     */
    async index({ params, response }: HttpContext) {
        try {
            const comments = await Comment.query()
                .where('postId', params.postId)
                .where('isApproved', true)
                .orderBy('createdAt', 'desc')

            return response.json(comments)
        } catch (error) {
            return response.status(500).json({ message: 'Failed to fetch comments' })
        }
    }

    /**
     * Submit a new comment (will be pending approval)
     */
    async store({ request, response }: HttpContext) {
        try {
            const data = request.only(['name', 'email', 'content', 'postId'])

            // Validate required fields
            if (!data.name || !data.email || !data.content || !data.postId) {
                return response.status(400).json({
                    message: 'Semua field harus diisi'
                })
            }

            // Create comment (not approved by default)
            const comment = await Comment.create({
                ...data,
                isApproved: false
            })

            return response.status(201).json({
                message: 'Komentar berhasil dikirim dan menunggu persetujuan admin',
                comment
            })
        } catch (error) {
            return response.status(500).json({
                message: 'Gagal mengirim komentar'
            })
        }
    }
}
