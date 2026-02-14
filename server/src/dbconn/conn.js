const mongoose = require("mongoose");
const MONGO_URL = process.env.MONGO_URL;

async function dbConn(){
    if(!MONGO_URL){
        throw new Error("Mongodb URL is not defined")
    }
    await mongoose.connect(MONGO_URL)
}
module.exports = dbConn;
