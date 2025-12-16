const WasteListing = require('../models/WasteListing');

// @desc    Get all waste listings (for matching)
// @route   GET /api/waste
// @access  Public (or Private)
const getListings = async (req, res) => {
    try {
        const { type } = req.query;
        let query = { status: 'available' };

        if (type) {
            query.wasteType = type;
        }

        const listings = await WasteListing.find(query).populate('generator', 'name email location');
        res.status(200).json(listings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a waste listing
// @route   POST /api/waste
// @access  Private (Generator)
const createListing = async (req, res) => {
    const { wasteType, quantity, description } = req.body;

    if (!wasteType || !quantity || !description) {
        res.status(400).json({ message: 'Please add all fields' });
        return;
    }

    try {
        const listing = await WasteListing.create({
            generator: req.user.id, // Assumes auth middleware sets req.user
            wasteType,
            quantity,
            description
        });
        res.status(201).json(listing);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a listing
// @route   DELETE /api/waste/:id
// @access  Private (Owner)
const deleteListing = async (req, res) => {
    try {
        const listing = await WasteListing.findById(req.params.id);

        if (!listing) {
            res.status(404).json({ message: 'Listing not found' });
            return;
        }

        // Check for user
        if (!req.user) {
            res.status(401).json({ message: 'User not found' });
            return;
        }

        // Make sure the logged in user matches the goal user
        if (listing.generator.toString() !== req.user.id) {
            res.status(401).json({ message: 'User not authorized' });
            return;
        }

        await listing.remove(); // or deleteOne() in newer mongoose
        // Note: Mongoose 7+ uses deleteOne

        res.status(200).json({ id: req.params.id });
    } catch (error) {
        // If deleteOne is needed
        if (error.message.includes('remove is not a function')) {
            const listing = await WasteListing.findById(req.params.id);
            if (listing) await listing.deleteOne();
            res.status(200).json({ id: req.params.id });
        } else {
            res.status(500).json({ message: error.message });
        }
    }
};

module.exports = {
    getListings,
    createListing,
    deleteListing,
};
