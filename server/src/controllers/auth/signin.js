const User=require("../../models/userSchema");
const bcrypt=require("bcrypt");
const constant=require("../../constants/constant");

const signIn=async(req,res,next)=>{
    try {
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(400).json({message:constant.Invalid_credentials});
        }
        const isUserExist=await User.findOne({email:email});
        if(!isUserExist){
            return res.status(404).json({message:constant.Invalid_credentials});
        }
        const isPasswordMatch=await bcrypt.compare(password,isUserExist.password);
        if(isPasswordMatch){
            req.user=isUserExist;
            next()
        }
        else{
            return res.status(400).json({message:constant.Invalid_credentials});
        }
    } catch (error) {
        return res.status(500).json({message:error.message});
    }
}

module.exports=signIn;