const userModel = require("../models/user.model")

async function registerController(req, res)  {
    const { username, password } = req.body;

    const user = await userModel.create({
        username,
        password
    })

    res.status(200).json({
        success: true,
        message: "User Registered Successfully",
        user
    })
}

async function loginController(req, res) {
    const { username, password } = req.body;

    const user = await userModel.find({ username });
    if (password !== user[0].password) {
        res.status(200).json({
            success: false,
            message: "Unauthorized"
        })
    }

    res.status(200).json({
        success: true,
        message: "Authorized"
    })
}

module.exports = {
    registerController,
    loginController
}