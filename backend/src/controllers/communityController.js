"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.communityController = void 0;
const Post_js_1 = require("../models/Post.js");
const ModerationReport_js_1 = require("../models/ModerationReport.js");
exports.communityController = {
    async getPosts(req, res) {
        try {
            const { type, city, page = 1, limit = 10 } = req.query;
            const skip = (Number(page) - 1) * Number(limit);
            const filter = { isReported: false };
            if (type && type !== 'All')
                filter.postType = type;
            if (city && city !== 'All')
                filter.chapterCity = new RegExp(`^${city}$`, 'i');
            const posts = await Post_js_1.Post.find(filter)
                .populate('authorId', 'name avatarUrl bike memberId')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(Number(limit));
            return res.json({ posts });
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    },
    async createPost(req, res) {
        try {
            const authorId = req.user.id;
            const { postType, title, content, imageUrl, chapterCity } = req.body;
            const post = await Post_js_1.Post.create({ authorId, postType, title, content, imageUrl, chapterCity });
            await post.populate('authorId', 'name avatarUrl bike memberId');
            return res.status(201).json({ post });
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    },
    async toggleLike(req, res) {
        try {
            const { postId } = req.params;
            const userId = req.user.id;
            const post = await Post_js_1.Post.findById(postId);
            if (!post)
                return res.status(404).json({ error: 'Post not found' });
            const alreadyLiked = post.likedBy.some((id) => id.toString() === userId.toString());
            if (alreadyLiked) {
                await Post_js_1.Post.findByIdAndUpdate(postId, {
                    $pull: { likedBy: userId },
                    $inc: { likesCount: -1 }
                });
                return res.json({ hasLiked: false });
            }
            else {
                await Post_js_1.Post.findByIdAndUpdate(postId, {
                    $addToSet: { likedBy: userId },
                    $inc: { likesCount: 1 }
                });
                return res.json({ hasLiked: true });
            }
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    },
    async reportPost(req, res) {
        try {
            const { postId } = req.params;
            const userId = req.user.id;
            const { reason, description, targetPreview } = req.body;
            const report = await ModerationReport_js_1.ModerationReport.create({
                targetType: 'post',
                targetId: postId,
                targetPreview: targetPreview || 'Reported community post',
                reportedBy: userId,
                reason,
                description,
                status: 'pending'
            });
            await Post_js_1.Post.findByIdAndUpdate(postId, { isReported: true });
            return res.status(201).json({ report });
        }
        catch (err) {
            return res.status(500).json({ error: err.message });
        }
    }
};
