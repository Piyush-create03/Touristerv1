const express = require("express");
const app = express();
const mongo = require("mongoose");
const expressError = require("./utils/expressError.js");
const ejsMate = require("ejs-mate");
const MongoStore = require("connect-mongo").default;
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const localStrategy = require("passport-local");
const cookieParser = require("cookie-parser"); //
const method = require("method-override");
const User = require("./models/user.js");

require("dotenv").config();



let dbURL = process.env.dbURL;





app.use(express.static("public"));
app.use(express.urlencoded({extended : true}));

app.engine("ejs",ejsMate);
app.use(cookieParser("code"));

app.set("view engine","ejs");
app.use(method("_method"))

let port = 3000;



// const store = MongoStore.create({
//     mongoUrl : dbURL,
//     crypto : {
//         secret : process.env.SECRET
//     },
//     touchAfter : 24 * 3600
// })




app.use(session({
    // store : store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true
    }
}));







app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());











app.use((req,res,next) =>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.curUser = req.user;
    res.locals.url = req.session.redirectUrl;


    next();
    
})





const router1 = require("./routes/listing.js");
const router2 = require("./routes/review.js");
const router3 = require("./routes/user.js");


// to get privacy req
app.get("/listings/privacy",(req,res) =>{
    res.render("footerlisting/privacy.ejs");

})

// to get terms req
app.get("/listings/terms",(req,res) =>{
    res.render("footerlisting/terms.ejs");

})

// to get company details req
app.get("/listings/company",(req,res) =>{
    res.render("footerlisting/company.ejs");

})



app.use("/listings",router1);
app.use("/listings/:id/reviews",router2);
app.use("/", router3);



app.get("/", (req, res) => {
    console.log("HI");
    res.redirect("/listings");
});





//connection with mongoose
async function connection(){


    await mongo.connect("mongodb://localhost:27017/tourister");
    console.log("connected to DB successfully");

    app.listen(port,()=>{
        console.log("Server is listening");
    })
    


}
connection();














app.get("/getCookies", (req, res) => {
    res.cookie("greet","hello",{signed : true});
    res.send("Cookies sent successfully");
});


app.all("/{*splat}",(req,res,next) =>{
    throw new expressError(400,"Page Not Found");

})

app.use((err,req,res,next) =>{
    let {status=500, message="Something went wrong"} = err;
    res.status(status).render("error.ejs",{message});
})





