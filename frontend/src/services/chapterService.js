import { MOCK_CHAPTERS } from '../data/mockData';
export const chapterService = {
    async getChapters() {
        return MOCK_CHAPTERS;
    },
    async getChapterBySlug(slug) {
        return MOCK_CHAPTERS.find(c => c.slug === slug || c.city.toLowerCase() === slug.toLowerCase()) || null;
    }
};
