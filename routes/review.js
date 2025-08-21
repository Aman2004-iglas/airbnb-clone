const express = require('express');
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync");
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware");
// const { reviewSchema } = require("../schema.js");
//  router = express.Router({mergeParams: true});
const ExpressError = require("../utils/ExpressError");
const Review = require("../models/review");
const Listing = require("../models/listing");
const reviewController = require("../controllers/review.js");



// reviews route:
router.post("/",isLoggedIn ,validateReview,  wrapAsync(reviewController.createReview));
// async(req, res) => {
//     let id = req.params.id;
//     let listing = await Listing.findById(id);
//    let newReview = new Review(req.body.review);
//    newReview.author = req.user._id;
//    console.log(newReview);
//     listing.reviews.push(newReview);
//     await newReview.save();
//     await listing.save();
//     console.log(newReview);
//     req.flash("success", "New Review created!");
//     res.redirect(`/listings/${id}`);
// }

// delete Reviews route:


router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.deleteReview)); 

// async(req, res) => {
//     let id = req.params.id;
//     let reviewId = req.params.reviewId;
//    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
//    await Review.findByIdAndDelete(reviewId);
//     res.redirect(`/listings/${id}`);
// }

module.exports = router;