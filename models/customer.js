const mongo = require("mongoose");

const schema = new mongo.Schema({
    name : {
        type : String,
        required : true
    },
    phone : {
        type : Number,
        required : true,
    },
    email : {
        type : String,
        required : true
    },
    userId : {
        type : mongo.Schema.Types.ObjectId,
        ref : "User",
        required : true
    },
    listing : {
        type : mongo.Schema.Types.ObjectId,
        ref : "Listing",
        required : true
    },
    // Snapshot of listing details at booking time
    listingDetails: {
        title: String,
        location: String,
        country: String,
        price: Number,
    },
        // Booking information
    checkIn: {
        type: Date,
        required: true
    },

    checkOut: {
        type: Date,
        required: true
    },

    guests: {
        type: Number,
        required: true,
        min: 1
    },

    totalPrice: {
        type: Number,
        required: true
    },
})

const Customer = mongo.model("Customer", schema);

module.exports = Customer;


