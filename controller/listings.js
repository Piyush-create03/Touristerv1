const Listing = require("../models/listing.js");
const Customer = require("../models/customer.js");
require("dotenv").config();

const mapToken = process.env.MAP_TOKEN;


//to show all listings
let index = async(req,res)=>{
    let listings = await Listing.find();
    res.render("listings/index.ejs",{listings});

}


//to get the dropwdown in where section

let dropwdownList =  async (req, res) => {
    try {
        let locations = await Listing.distinct("location");
        res.json(locations);
    } catch (err) {
        res.status(500).json({ error: "Unable to fetch locations" });
    }
}


//to create a new listing
let newList = (req,res) =>{

    res.render("listings/form.ejs");

}

//to create a new listing post request
let newListPost = async(req,res,next) =>{
    let location = req.body.location;

    const surl = `https://api.mapbox.com/search/geocode/v6/forward?q=${encodeURIComponent(location)}&limit=1&access_token=${mapToken}`;
    const response = await fetch(surl);

    // Convert response into JSON
    const data = await response.json();

    // Check whether results exist
    if (data.features.length === 0) {
        console.log("No location found");
    }

    let result = data.features[0].geometry;
    


    
    let filename = req.file.filename;
    let url = req.file.path;

    let newListing = new Listing({...req.body});
    newListing.geometry = result;
    newListing.owner = req.user._id;
    newListing.image = {url,filename};
    let result2 = await newListing.save();
    console.log(result2);
    req.flash("success","Listing created successfully");
    res.redirect("/listings");
}

//to book a new listing
let bookListGet = async(req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    res.render("listings/book.ejs", {listing});

}

//to book a new listing post request
let bookListPost = async(req,res) =>{
    let id = req.params.id;

    console.log(id);
    console.log(req.user);
    let result = req.body;
    let listing = await Listing.findById(id);
    let newCustomer = new Customer({...req.body});
    newCustomer.userId = req.user._id;
    newCustomer.listing = id;
    newCustomer.listingDetails ={
        title : listing.title,
        location : listing.location,
        country : listing.country, 
        price : listing.price  
    }


    await newCustomer.save()
    console.log(newCustomer);
    console.log(result);
    req.flash("success", "Booking successfull Our Agent Will Contact Soon");
    res.redirect(`/listings/${id}`)

}

//to edit a listing get request
let editList = async(req,res) =>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    
    originalUrl = listing.image.url.replace("/upload","/upload/e_blur:400")
    
    res.render("listings/edit.ejs",{listing, originalUrl});
}

//to edit a listing put request

let editListPut = async(req,res) =>{

    let {id} = req.params;
    let Listing1 = await Listing.findById(id);

    // Update normal listing fields
    Object.assign(Listing1, req.body);

    let location = req.body.location;

    const surl = `https://api.mapbox.com/search/geocode/v6/forward?q=${encodeURIComponent(location)}&limit=1&access_token=${mapToken}`;
    const response = await fetch(surl);

    // Convert response into JSON
    const data = await response.json();

    // Check whether results exist
    if (data.features.length === 0) {
        return console.log("No location found");
    }

    let result = data.features[0].geometry;
    Listing1.geometry = result;

    if(req.file){
        Listing1.image = {
            url : req.file.path,
            filename : req.file.filename
        }
        
    }
    await Listing1.save();
    
    req.flash("success","Listing Edited successfully");
    res.redirect(`/listings/${id}`);
}

//to show a listing

let showList = async(req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id).populate({path : "reviews",populate : {path : "author"}}).populate("owner");
    
    const mapToken = process.env.MAP_TOKEN;

    if(!listing){
        req.flash("error","Listing doesn't exist");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing, mapToken});
}

//to delete a listing

let deleteList = async(req,res) =>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Listing Deleted successfully");
    res.redirect("/listings");

}

module.exports = {index,newList, newListPost, editList, editListPut,showList,deleteList, dropwdownList, bookListGet, bookListPost};