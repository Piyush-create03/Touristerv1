const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const data = require("./data.js");

require("dotenv").config({
    path : "../.env"
});






const mapToken = process.env.MAP_TOKEN;

async function initialize() {

    await mongoose.connect("mongodb://127.0.0.1:27017/tourister");
    console.log("Connected to DB successfully");
    await Listing.deleteMany({});
    let updatedData = [];
    for (const listing of data) {
        let location = listing.location;
        const surl = `https://api.mapbox.com/search/geocode/v6/forward?q=${encodeURIComponent(location)}&limit=1&access_token=${mapToken}`;
        let response = await fetch(surl);

        if (!response.ok) {
    let errorData = await response.json();

    console.log("Status:", response.status);
    console.log("Error:", errorData);

    throw new Error(`Geocoding failed for ${location}`);
}

        let data1 = await response.json();

        if (!data1.features || data1.features.length === 0) {
            console.log(`No coordinates found for ${location}`);
            continue;
        }

        let geometry = data1.features[0].geometry;

        updatedData.push({
            ...listing,
            owner: "6b129c0c72745a08878740b3",
            geometry: geometry
        });
    }

    await Listing.insertMany(updatedData);

    console.log("All listings saved successfully");

}

initialize().catch(console.error);

