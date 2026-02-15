const express=require("express");
const {router}=express();
const verifyUser=require("../middlewares/verifyUser");
const sentRequest=require("../controllers/request/sentRequest");
const statusRequest=require("../controllers/request/statusRequest");
const getConnections=require("../controllers/request/connection");
const gettingFeed=require("../controllers/request/gettingFeed");


router.post("/sentrequest",verifyUser,sentRequest);
router.put("/statusrequest",verifyUser,statusRequest);
router.get("/getconnection",verifyUser,getConnections);
router.get("/gettingfeed",verifyUser,gettingFeed);

module.exports=router;