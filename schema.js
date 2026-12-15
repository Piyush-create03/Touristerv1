const Joi = require("joi");

const lSchema = Joi.object({
        title : Joi.string().required(),
        description : Joi.string().required(),
        image : Joi.object({
            url : Joi.string().required(),
            filename : Joi.string().required(),
        }),
        price : Joi.number().required().min(100).max(10000),



        location : Joi.string().required(),
        country : Joi.string().required()
    })




const rSchema = Joi.object({
    rating: Joi.number()
        .integer()
        .min(1)
        .max(5)
        .required(),

    comments: Joi.string().required()
});

module.exports = {rSchema,lSchema};