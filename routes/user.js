const express = require("express");
const passport = require("passport");

const router = express.Router();

const userController = require("../controller/users.js");



router.get("/signup",userController.getSignUp)

router.post("/signup", userController.postSignUp);

router.get("/login",userController.getLogin);

router.post("/login",
    (req,res,next) => {
        req.redirectUrl = req.session.redirectUrl || "/listings";
        next();
    },
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true
    }),userController.postLogin
);


router.get("/logout",userController.postLogout);


module.exports = router;




























