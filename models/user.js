const mongo = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default;


const schema = new mongo.Schema({
    email : {
        type : String,
        required : true
    }
})

schema.plugin(passportLocalMongoose);


const User = mongo.model("User", schema);

module.exports = User;


