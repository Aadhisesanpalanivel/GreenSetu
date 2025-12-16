const express = require('express');
const router = express.Router();
const { getListings, createListing, deleteListing } = require('../controllers/wasteController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(getListings) // Public/Protected? Requirements said Match... let's keep GET public for now or industry only. 
    .post(protect, createListing);

router.route('/:id')
    .delete(protect, deleteListing);

module.exports = router;
