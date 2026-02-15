const { mongoose } = require("mongoose");
const Request = require("../../models/requestSchema");
const User = require("../../models/userSchema");

const gettingFeed = async (req, res) => {
    try {
        const user = req.user;
        const gettingReq = await Request.find({
            $or: [{ fromuser: user._id }, { touser: user._id }]
        })

        let excludeIds = [
            user._id,
            ...gettingReq.flatMap(item => [item.fromuser, item.touser])
        ]

        const newFormatdata = [...new Set(excludeIds)];

        const gettingFeed = await User.find({
            _id: {
                $nin: newFormatdata
            }
        }).select("email")
        return res.status(200).json({ data: gettingFeed, message: "getting feed successfully" })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: error.message })
    }
}

module.exports = gettingFeed;