const Listing = require("../models/listing.js");
const Review = require("../models/review.js");


let reviewPost = async(req,res) =>{
    console.log(req.body);
    let {id} = req.params;
    let result = await Listing.findById(req.params.id);
    console.log(req.body);
    if(!req.body.review.rating){
        req.flash("error", "You have to give rating");
        return res.redirect(`/listings/${id}`);
    }
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    

    result.reviews.push(newReview);
    result.geometry.type = "Point";
    console.log(req.body.review);

    await result.save();
    await newReview.save();

    console.log("review saved successfully");
    res.redirect(`/listings/${id}`);

}

// const Listing = require("../models/listing.js");
// const Review = require("../models/review.js");

// let reviewPost = async (req, res) => {

//     let { id } = req.params;

//     let result = await Listing.findById(id);
//     console.log(req.body.review);

//     if (!req.body.review || !req.body.review.rating) {
//         req.flash("error", "You have to give a rating before submitting your review.");
//         return res.redirect(`/listings/${id}`);
//     }

//     let newReview = new Review(req.body.review);

//     newReview.author = req.user._id;

//     result.reviews.push(newReview);

//     result.geometry.type = "Point";

//     await result.save();
//     await newReview.save();

//     req.flash("success", "Review added successfully!");

//     res.redirect(`/listings/${id}`);
// };

let reviewDelete = async(req,res) =>{
    let {id,reviewId} = req.params;
    await Listing.findByIdAndUpdate(id, {$pull : {reviews : reviewId}});

    await Review.findByIdAndDelete(reviewId);
    req.flash("success","Listing Deleted successfully");
    res.redirect(`/listings/${id}`);
}

module.exports = {reviewPost, reviewDelete};