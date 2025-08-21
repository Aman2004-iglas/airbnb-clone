const express = require ('express');
const router = express.Router();
const User = require('../models/user');
const wrapAsync = require('../utils/wrapAsync');
const passport = require('passport');
const { saveRedirectUrl } = require('../middleware');
const userController = require("../controllers/user.js");


router.route("/signup").get( userController.signupForm)
                       .post(wrapAsync(userController.signupPost));


// router.get('/signup', userController.signupForm);
// (req, res) => {
//     res.render('users/signup');
// }

// router.post("/signup", wrapAsync(userController.signupPost));

router.route("/login").get(userController.loginForm)
                      .post(saveRedirectUrl,
    passport.authenticate("local", {failureRedirect: "/login", failureFlash: true}), 
    wrapAsync(userController.loginPost));
    router.get('/logout', userController.logout);


    // login route:
// router.get('/login', userController.loginForm);
// (req, res) => {
//     res.render('users/login');
// }

// router.post(
//     '/login', saveRedirectUrl,
//     passport.authenticate("local", {failureRedirect: "/login", failureFlash: true}), 
//     wrapAsync(userController.loginPost));
// async(req, res) => {
//     req.flash("success", "Welcome back!");
//     res.redirect(res.locals.redirectUrl || "/listings");   
// }

// logout route:
//  (req, res, next) => {
//     req.logout((err) => {
//         if (err) {
//             return next(err);
//         }
//         req.flash("success", "Goodbye, You have logged out!");
//         res.redirect("/listings");
//     });
// }
module.exports = router;