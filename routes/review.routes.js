const express = require('express');
const router = express.Router();
const { getReviews, getReviewById, postReview, putReview, deleteReview } = require('../controllers/review.controller');
const verifyToken = require('../middlewares/auth.middleware');

router.get('/', getReviews);
router.get('/:id', getReviewById);
router.post('/', verifyToken, postReview);
router.put('/:id', verifyToken, putReview);
router.delete('/:id', verifyToken, deleteReview);

module.exports = router;