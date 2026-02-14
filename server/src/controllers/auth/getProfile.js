const getProfile=async(req,res)=>{
    try {
        const user=req.user;
        return res.status(200).json({data:user});
    } catch (error) {
        return res.status(500).json({message:error.message});
    }
}

module.exports=getProfile;