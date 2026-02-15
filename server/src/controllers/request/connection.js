const Request = require("../../models/requestSchema");
const constants = require("../../constants/constant");
const GetConnections = async (req, res) => {
    try {
        const user = req.user;
        const getConnections = await Request.find({
            status: "accepted",
            $or: [{ fromuser: user._id }, { touser: user._id }]
        }).populate("fromuser", "email").populate("touser", "email");
        return res.status(200).json({ data: getConnections, message: "getting connections successfully" })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

module.exports = GetConnections;