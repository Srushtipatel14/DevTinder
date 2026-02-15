const Request = require("../../models/requestSchema");
const User = require("../../models/userSchema");
const constants = require("../../constants/constant");

const sentRequest = async (req, res) => {
    try {
        const { touser } = req.body;
        const user = req.user;
        const isUserExist = await User.findById({ _id: touser });
        if (!isUserExist) {
            return res.status(404).json({ message: constants.User_not_Found })
        }
        const fromuser = user._id;
        if (fromuser.toString() === touser.toString()) {
            return res.status(404).json({ message: constants.Cant_sent_Request })
        }
        const isRequestExist = await Request.findOne({
            $or: [
                { fromuser: fromuser, touser: touser },
                { fromuser: touser, touser: fromuser }
            ]
        });
        if (isRequestExist) {
            return res.status(400).json({ message: constants.Request_Already_sent })
        }
        const reqData = new Request({
            fromuser: fromuser,
            touser: touser
        });
        await reqData.save();
        return res.status(200).json({ message: "connection request sent successfully" });
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

module.exports = sentRequest;