const mongoose = require("mongoose");

const requestSchema = mongoose.Schema({
    fromUser: {
        type: mongoose.Types.ObjectId,
        require: true
    },
    toUser: {
        type:mongoose.Types.ObjectId,
        require: true
    },
    status: {
        type: String,
        required:true,
        enum:["acceptd","ignored","pending"]
    }
})

module.exports = mongoose.model("request", requestSchema);