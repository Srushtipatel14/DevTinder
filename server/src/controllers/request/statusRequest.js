const Request = require("../../models/requestSchema");
const constants = require("../../constants/constant");
const { run } = require("node:test");
const statusRequest = async (req, res) => {
    try {
        const { status, _id } = req.body;
        const user = req.user
        const isRequestPresent = await Request.findById({ _id: _id });

        if (!isRequestPresent) {
            return res.status(404).json({ message: constants.Request_Not_Found })
        }

        if (user._id.toString() !== isRequestPresent.touser.toString()) {
            return res.status(403).json({ message: constants.Not_Authorized })
        }

        if (isRequestPresent.status !== constants.Pending) {
            return res.status(400).json({ message: constants.Stuats_Changes })
        }

        await Request.findOneAndUpdate({ _id: _id }, {
            $set: { status: status },
        }, { runValidators: true })
        
        return res.status(200).json({ message: "status change successfully" })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

module.exports = statusRequest;