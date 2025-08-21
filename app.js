
if(process.env.NODE_ENV !== "production"){
    require("dotenv").config();
}

console.log(process.env.SECRET);

const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require("path");
const ejs = require("ejs");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const joi = require("joi");
const listingRouter = require("./routes/listings.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");
const mongoconn = require("./mongoconn");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user");

const port = 3000;
mongoconn();

const dbUrl = process.env.ATLASDB_URL;

const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: process.env.SECRET
    },
    touchAfter: 24 * 60 * 60,
    
});
store.on("error", function(e){
    console.log("SESSION STORE ERROR", e);
});

const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
       // expires: Date.now() + 1000 * 60 * 60 * 24 * 7,  // 7 days
        expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),  // ✅ fixed
        maxAge: 1000 * 60 * 60 * 24 * 7                 // 7 days
    }
};


app.use(session(sessionOptions));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(flash());


// __________Passport authenticate after session___________
app.use(passport.initialize());
app.use(passport.session());//give session access to passport
passport.use(new LocalStrategy(User.authenticate()));//login/signIn
passport.serializeUser(User.serializeUser());//store infos about user
passport.deserializeUser(User.deserializeUser());
// __________Passport authenticateend_______________________




app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;//sesson me user info store honge
    next();
});

// test registered or not
// app.get("/demouser", async (req, res) => {
//     let fakeUser = new User({ username: "aman", email: "amanverma@.com" });
//     let registeredUser = await User.register(fakeUser, "amanpassword");
//     res.send(registeredUser);
// });

app.get('/', (req, res) => {
    res.render("listings/home");
});



app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);//"/.." aaye to reviews file me jayega 
app.use("/", userRouter);


app.use((err, req, res, next) => {
    const { statusCode = 500 } = err;
    if (!err.message) err.message = "Something went wrong!";
    res.status(statusCode).render("error", { err });
});




app.listen(port, () => {
    console.log(` listening at http://localhost:${port}/listings`);
});
