import { api } from './api';
import { MOCK_POSTS } from '../data/mockData';
export const communityService = {
    async getPosts(params = {}) {
        try {
            const query = new URLSearchParams();
            if (params.type && params.type !== 'All')
                query.set('type', params.type);
            if (params.city && params.city !== 'All')
                query.set('city', params.city);
            query.set('page', String(params.page || 1));
            query.set('limit', String(params.limit || 10));
            const data = await api.get(`/api/posts?${query}`);
            return { posts: data.posts, total: data.posts.length };
        }
        catch {
            // Fallback to mock data
            let filtered = [...MOCK_POSTS];
            if (params.type && params.type !== 'All')
                filtered = filtered.filter(p => p.postType === params.type);
            if (params.city && params.city !== 'All')
                filtered = filtered.filter(p => p.chapterCity?.toLowerCase() === params.city?.toLowerCase());
            const page = params.page || 1;
            const limit = params.limit || 10;
            return { posts: filtered.slice((page - 1) * limit, page * limit), total: filtered.length };
        }
    },
    async createPost(data) {
        const result = await api.post('/api/posts', {
            postType: data.postType,
            title: data.title,
            content: data.content,
            imageUrl: data.image,
            chapterCity: data.chapterCity
        });
        return result.post;
    },
    async toggleLike(postId) {
        try {
            const result = await api.post(`/api/posts/${postId}/like`, {});
            // likesCount is managed server-side; return optimistic value
            return { likesCount: 0, hasLiked: result.hasLiked };
        }
        catch {
            return { likesCount: 0, hasLiked: false };
        }
    },
    async addComment(_postId, _comment) {
        // Comments endpoint not yet in backend — extend when added
        throw new Error('addComment via API not yet implemented');
    },
    async reportPost(data) {
        const result = await api.post(`/api/posts/${data.targetId}/report`, {
            reason: data.reason,
            description: data.description,
            targetPreview: data.targetPreview
        });
        return result.report;
    }
};
