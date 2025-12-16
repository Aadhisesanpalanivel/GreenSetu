const mongoose = require('mongoose');

const wasteListingSchema = new mongoose.Schema({
    generator: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    wasteType: {
        type: String,
        required: [true, 'Please specify waste type']
    },
    quantity: {
        type: Number,
        required: [true, 'Please add quantity in kg']
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    status: {
        type: String,
        enum: ['available', 'scheduled', 'collected'],
        default: 'available'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('WasteListing', wasteListingSchema);
