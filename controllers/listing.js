
const Listing = require("../models/listing");
module.exports.index = async(req, res) => {
    let allListings = await Listing.find({});
    res.render("listings/index.ejs", {allListings});//-> /views/ -> listings/index.ejs
};

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing =  async(req, res) => {
    let id = req.params.id;
  let listing = await Listing.findById(id).populate({path: "reviews", populate: {path: "author"}}).populate("owner");//imp
  if(!listing){
      req.flash("error", "Listing not found!");  //req me flash jayegi tb flash.ejs show hogi
      return res.redirect("/listings");
  }
//   console.log(listing);
    res.render("listings/show.ejs", {listing});
}

module.exports.newpost = async (req, res, next) => {
    let { title, description, image, price, location, country } = req.body.listing;
    let url = req.file.path;
    let filename = req.file.filename;
    console.log(url, "....", filename);
    let addListing = new Listing({ title, description, image, price, location, country });
    addListing.owner = req.user._id;
    addListing.image = { url, filename };
    await addListing.save();
req.flash("success", "Listing added successfully");
    res.redirect("/listings");
}

module.exports.listingEditForm = async(req, res) => {
    let id = req.params.id;
    let listing = await Listing.findById(id);
if (!listing) {
    req.flash("error", "Listing not found that you requested for edit!");
    return res.redirect("/listings");
}
let originalImageUrl = listing.image.url;
originalImageUrl = originalImageUrl.replace("/upload", "/upload/h_300,w_300");//add filters on original image when show it(to reduce high ko reduce kro)
    res.render("listings/edit.ejs", {listing, originalImageUrl});
}




module.exports.listingUpdate = async (req, res) => {
  let id = req.params.id;
  let listing = await Listing.findById(id);

  listing.title = req.body.listing.title;
  listing.description = req.body.listing.description;
  listing.price = req.body.listing.price;
  listing.location = req.body.listing.location;
  listing.country = req.body.listing.country;

  if (req.file) {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
  }

  await listing.save(); // ✅ always save

  req.flash("success", "Listing updated!");
  res.redirect(`/listings/${id}`);
};



// module.exports.listingUpdate = async(req, res) => {
//     let id = req.params.id;
//     let listing = await Listing.findById(id);

//     listing.title = req.body.listing.title;
//     listing.description = req.body.listing.description;
//     // listing.image = req.body.listing.image;
//     listing.price = req.body.listing.price;
//     listing.location = req.body.listing.location;
//     listing.country = req.body.listing.country;

//     if(typeof req.file !== "undefined"){
//     let url = req.file.path;
//     let filename = req.file.filename;
//     listing.image = { url, filename };
//       await listing.save();
//     }
  
//     req.flash("success", "Listing updated!");
//     res.redirect(`/listings/${id}`);
// }

module.exports.listingDelete = async(req, res) => {
    let id = req.params.id;
    await Listing.findByIdAndDelete(id);
   req.flash("success", "Listing deleted!");
    res.redirect("/listings");
}