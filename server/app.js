require("dotenv").config();
const PORT = process.env.PORT || 8000;
const dbConn = require("./src/dbconn/conn");
const express = require("express");
const app = express();
const authRoutes=require("./src/routes/authRoutes");
const requestRoutes=require("./src/routes/requestRoutes");
const cookieParser = require('cookie-parser');


app.use(express.json())
app.use(cookieParser())
app.use("/auth",authRoutes);
app.use("/request",requestRoutes);


async function startServer() {
    try {
        await dbConn();
        app.listen(PORT);

    } catch (error) {
        console.log(error)
    }
}

startServer();
