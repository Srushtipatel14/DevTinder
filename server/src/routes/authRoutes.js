const express=require("express")
const {router}=express();
const signup=require("../controllers/auth/signup");
const signIn=require("../controllers/auth/signin");
const generateToken=require("../middlewares/generateToken");
const logout=require("../controllers/auth/logout");
const verifyUser=require("../middlewares/verifyUser");
const getProfile=require("../controllers/auth/getProfile");
const editProfile=require("../controllers/auth/editProfile");

router.post("/signup",signup,generateToken);
router.post("/signin",signIn,generateToken);
router.post("/logout",logout);
router.get("/profile",verifyUser,getProfile); 
router.put("/profile",verifyUser,editProfile);

module.exports=router;
