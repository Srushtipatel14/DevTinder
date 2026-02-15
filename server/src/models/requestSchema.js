const mongoose = require("mongoose");
const validator = require('validator');

const requestSchema = mongoose.Schema({
    fromuser: {
        type: mongoose.Types.ObjectId,
        require: true,
        ref:"user"
    },
    touser: {
        type:mongoose.Types.ObjectId,
        require: true,
        ref:"user"
    },
    status: {
        type: String,
        required:true,
        enum:{
            values:["accepted","ignored","pending"],
            message:'{VALUE} is not supported status'
        },
        default:"pending"
    }
},{timestamps:true})

module.exports = mongoose.model("request", requestSchema);