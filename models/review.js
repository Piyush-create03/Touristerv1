const mongo = require("mongoose");

const reviewSchema = new mongo.Schema({
    comments : String,
    rating : {
        type : Number,
        min : 1,
        max : 5
    },
    created_at : {
        type : Date,
        default : Date.now()
    },
    author : {
        type : mongo.Schema.Types.ObjectId,
        ref : "User"
    },
    
})

const Review = mongo.model("Review",reviewSchema);

module.exports = Review;