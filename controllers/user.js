// const express = require ('express');
// const router = express.Router();
const User = require('../models/user');
// const wrapAsync = require('../utils/wrapAsync');
// const passport = require('passport');
// const { saveRedirectUrl } = require('../middleware');
// const userController = require("../controllers/user.js");

module.exports.signupForm = (req, res) => {
     res.render('users/signup');
 }

 module.exports.signupPost = async(req, res) => {
    try{
      let { username, email, password } = req.body;
     let newUser = new User({ username, email });
     const registeredUser = await User.register(newUser, password);
     console.log(registeredUser);
     req.login(registeredUser, (err) => {
         if (err) {
             return next(err);
         }
         req.flash("success", "Welcome to airbnb!");
         res.redirect("/listings");
     })
     
    }
    catch(e){
     req.flash("error", e.message);
     res.redirect("/signup");
    }
 }

 module.exports.loginForm = (req, res) => {
    res.render('users/login');
}


module.exports.loginPost = async(req, res) => {
    req.flash("success", "Welcome back!");
    res.redirect(res.locals.redirectUrl || "/listings");   
}

module.exports.logout =  (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "Goodbye, You have logged out!");
        res.redirect("/listings");
    });
}