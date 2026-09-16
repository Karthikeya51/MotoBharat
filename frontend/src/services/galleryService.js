import { MOCK_GALLERY } from '../data/mockData';
const GALLERY_STORAGE_KEY = 'motobharat_gallery_list';
function getStoredGallery() {
    try {
        const raw = localStorage.getItem(GALLERY_STORAGE_KEY);
        if (raw)
            return JSON.parse(raw);
    }
    catch {
        // fallback
    }
    localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(MOCK_GALLERY));
    return MOCK_GALLERY;
}
export const galleryService = {
    async getPhotos(params = {}) {
        const photos = getStoredGallery();
        return photos.filter(p => {
            if (params.category && params.category !== 'All' && p.category !== params.category) {
                return false;
            }
            if (params.year && params.year !== 'All' && p.year !== Number(params.year)) {
                return false;
            }
            if (params.city && params.city !== 'All' && p.chapterCity.toLowerCase() !== params.city.toLowerCase()) {
                return false;
            }
            return true;
        });
    },
    async likePhoto(id) {
        const photos = getStoredGallery();
        const photo = photos.find(p => p.id === id);
        if (photo) {
            photo.likesCount += 1;
            localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(photos));
            return photo.likesCount;
        }
        return 0;
    }
};
