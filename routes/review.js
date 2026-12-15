const express = require("express");

const wrapAsync = require("../utils/wrapAsync.js");//
const expressError = require("../utils/expressError.js");//
const router = express.Router({ mergeParams: true });


const {loggedIn,author} = require("../middleware.js");
const reviewController = require("../controller/reviews.js");


const {rSchema} = require("../schema.js");



// const express = require("express");
// const app = express();
// const Listing = require("../models/listing.js");
// app.use(express.urlencoded({extended : true}));
// const wrapAsync = require("../utils/wrapAsync.js");//
// const expressError = require("../utils/expressError.js");//
// const router = express.Router({ mergeParams: true });
// app.use(express.static("public"));//
// app.set("view engine","ejs");
// const ejsMate = require("ejs-mate");
// app.engine("ejs",ejsMate);
// const Review = require("../models/review.js");

// const {loggedIn,author} = require("../middleware.js");
// const reviewController = require("../controller/reviews.js");


// const {rSchema} = require("../schema.js");


const validateReview = (req, res, next) => {
    let result = rSchema.validate(req.body.review);
    if (result.error) {
        throw new expressError(400, result.error.details[0].message);
    }
    next();
};



//reviews after posting
// router.post("/",loggedIn,validateReview , wrapAsync(reviewController.reviewPost));

router.post(
    "/",loggedIn,
    (req, res, next) => {
        let rating = Number(req.body.review?.rating);

        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            req.flash("error", "You have to give a rating");
            return res.redirect(`/listings/${req.params.id}`);
        }

        next();
    },


    validateReview,
    wrapAsync(reviewController.reviewPost)
);





//review route for deletion
router.delete("/:reviewId",loggedIn,author,wrapAsync(reviewController.reviewDelete))


module.exports = router;