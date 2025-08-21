const express = require('express');
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
// const ExpressError = require("../utils/ExpressError");
// const { listingSchema } = require("../schema");

const Listing = require("../models/listing");
const { listingSchema, reviewSchema } = require("../schema.js");
const { isLoggedIn, isOwner, validateListing } = require('../middleware.js');//check login

const listingController = require("../controllers/listing.js")
const multer = require("multer");
const { storage } = require('../cloudConfig.js');
const upload = multer({storage});



router.route("/").get( wrapAsync(listingController.index))
                 .post( isLoggedIn, validateListing, upload.single('listing[image]'), wrapAsync(listingController.newpost)); 
                
                //  .post( , (req, res) => {//file ki form he listing save hogi
                //     res.send(req.file);
                // });

// new route:
router.get("/new", isLoggedIn, listingController.renderNewForm);


router.route("/:id").get(wrapAsync(listingController.showListing))
                    .put(validateListing, isLoggedIn, isOwner, upload.single('listing[image]'), wrapAsync(listingController.listingUpdate))
                    .delete(isLoggedIn, isOwner, wrapAsync(listingController.listingDelete))


// edit route:
router.get("/:id/edit", isLoggedIn, isOwner ,wrapAsync(listingController.listingEditForm));


// show route:
// router.get("/:id", );


// index route
// router.get('/', wrapAsync(listingController.index));


// create new listing:
// router.post("/", validateListing, wrapAsync(listingController.newpost)); 



//update route:
// router.put("/:id", );


//delete route:
// router.delete("/:id", isLoggedIn, isOwner, wrapAsync(listingController.listingDelete));



module.exports = router;