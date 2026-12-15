const express = require("express");
const wrapAsync = require("../utils/wrapAsync.js");//
const expressError = require("../utils/expressError.js");//
const router = express.Router({ mergeParams: true });



const {lSchema} = require("../schema.js");
const {loggedIn,owner} = require("../middleware.js");

const listingController = require("../controller/listings.js");




const multer = require("multer");
const { storage } = require("../cloudconfig.js");
const Listing = require("../models/listing.js");

const upload = multer({ storage });








const validateListing = ((req,res,next)=>{
    let result = lSchema.validate(req.body);
    if(result.error){
        throw new expressError(404,result.error.details[0].message);
    }
    else{
        next();
    }
})










//home page - to get all the listings
router.get("/",wrapAsync(listingController.index))



//to create a new listing
router.get("/new",loggedIn,listingController.newList)

// to create a new listing - post request
router.post("/create",loggedIn,upload.single("image[url]"),validateListing,wrapAsync(listingController.newListPost))


router.get("/locations",listingController.dropwdownList);

router.get("/search",async(req,res)=>{
    let {destination} = req.query;
    let listings = await Listing.find({
        location : destination
    })
    res.render("listings/destination.ejs", {listings});
})






// to edit a listing
router.get("/:id/edit",loggedIn,owner,wrapAsync(listingController.editList))

// to edit a listing - put request
router.put("/:id/update",loggedIn,owner,upload.single("image[url]"),validateListing,wrapAsync(listingController.editListPut))

//to book a listing - get request
router.get("/:id/book", loggedIn,wrapAsync(listingController.bookListGet))

//to book a listing - post request
router.post("/:id/book", loggedIn,wrapAsync(listingController.bookListPost))



router
    .route("/:id")
    .get(wrapAsync(listingController.showList))
    .delete(loggedIn,owner,wrapAsync(listingController.deleteList))






module.exports = router;