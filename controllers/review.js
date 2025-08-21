const Listing = require("../models/listing");
const Review = require("../models/review");



module.exports.createReview = async(req, res) => {
    let id = req.params.id;
    let listing = await Listing.findById(id);
   let newReview = new Review(req.body.review);
   newReview.author = req.user._id;
   console.log(newReview);
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();
    console.log(newReview);
    req.flash("success", "New Review created!");
    res.redirect(`/listings/${id}`);
}

module.exports.deleteReview =  async(req, res) => {
    let id = req.params.id;
    let reviewId = req.params.reviewId;
   await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
   await Review.findByIdAndDelete(reviewId);
    res.redirect(`/listings/${id}`);
}