const Listing = require("./models/listing.js");
const Review = require("./models/review.js");



const loggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in first");
        return res.redirect("/signup");
    }
    next();
};

// const owner = (async(req,res,next)=>{
//     let {id} = req.params;
//     let listing = await Listing.findById(id);
//     if(!(curUser && curUser._id.equals(listing.owner._id))){
//         req.flash("error", "You are not the owner of this listing");
//         return res.redirect(`/listings/${id}`);
//     }
//     next();

// })

const owner = (async(req,res,next)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!(res.locals.curUser && res.locals.curUser._id.equals(listing.owner._id))){
        req.flash("error", "You are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();

})

const author = (async(req,res,next)=>{
    let {id,reviewId} = req.params;
    let review = await Review.findById(reviewId);
    if(!(res.locals.curUser && res.locals.curUser._id.equals(review.author._id))){
        req.flash("error", "You are not the author of this review");
        return res.redirect(`/listings/${id}`);
    }
    next();

})





module.exports = {loggedIn, owner,author};






