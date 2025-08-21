const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Review = require('./review.js');


const listingSchema = new Schema({
    title: { type: String,
         required: true },

    description: { type: String, required: true },
    image: { 
        url: { type: String  },
        filename : { type: String },
        // type: String,
        //  default: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0HrpsMp1rqoMs3UnnPLHLg4Vx04zy2njOPw&s",
        // set: (v) => v === "" 
        //     ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0HrpsMp1rqoMs3UnnPLHLg4Vx04zy2njOPw&s" 
        //     : v 
    },
    price: {
        type: Number,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true
    },

    reviews: [//array for many reviews(one to many relationship)
        {
            type: Schema.Types.ObjectId,
            ref: 'Review',     //reference to the review model
        },
    ],

    owner: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    }
});

listingSchema.post('findOneAndDelete', async(listing) => {
    if (listing.reviews.length) {
        const reviewIds = listing.reviews.map(review => review._id);
        await Review.deleteMany({ _id: { $in: reviewIds } });
    }
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;
