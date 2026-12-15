const mongo = require("mongoose");
const Review = require("./review.js");

const schema = new mongo.Schema({
    title : String,
    description : String, 
    image: {
        filename: String,
        url: String
    },
    price : Number, 
    location : String, 
    country : String,
    reviews : [
        {
            type : mongo.Schema.Types.ObjectId,
            ref : "Review"
        }
    ], 
    owner : {
            type : mongo.Schema.Types.ObjectId,
            ref : "User"
    },
    geometry : {
        type : {
            type : String,
            enum : ["Point"],
            required : true
        },
        coordinates : {
            type : [Number],
            required : true
        }
    }

    
})

schema.post("findOneAndDelete",async(listing) =>{
    await Review.deleteMany({_id : {$in : listing.reviews}});
})



const Listing = mongo.model("Listing",schema);

module.exports = Listing;