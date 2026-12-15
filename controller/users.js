const User = require("../models/user.js");

const passport = require("passport");


let getSignUp = (req,res) =>{
    res.render("starter/sign.ejs");
}

let postSignUp =  async(req,res) => {
    try {
        let {username, email, password} = req.body;
        const user1 = new User({username,email});
        const registeredUser1 = await User.register(user1,password);
        const redirectUrl = req.session.redirectUrl || "/listings";
        req.login(registeredUser1,(err) => {
            if(err) {
                req.flash("error","Login Failed");
                return res.redirect("/signup");
            }
            req.flash("success","Welcome to Tourister!");
            delete req.session.redirectUrl;
            res.redirect(redirectUrl);
        });
    }
    catch(err) {
        req.flash("error","User Already Registered With The Same Username");
        res.redirect("/signup");
    }
}

let getLogin = (req,res) =>{
    res.render("starter/login.ejs");
}

let postLogin = (req,res) => {
        req.flash("success","You are logged in!");
        res.redirect(req.redirectUrl);
    }

let postLogout = (req,res,next) => {
    req.logout((err) => {
        if(err) {
            return next(err);
        }
        req.flash("success","User logged out");
        res.redirect("/listings");
    });
}

module.exports = {getSignUp, postSignUp, getLogin, postLogin, postLogout};