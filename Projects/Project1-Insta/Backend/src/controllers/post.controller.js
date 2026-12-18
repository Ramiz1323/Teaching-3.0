const jwt = require("jsonwebtoken");
const postModel = require("../models/post.model");

async function createPostController(req, res){
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message:"Token not provided, Unauthorized access"
        })
    }

    let decoded = null

    try{
        decoded = jwt.verify(token, process.env.JWT_SECRET)
    }catch(err){
        return res.status(401).json({
            message: "user not authorized"
        })
    }

    // console.log(decoded.id);

    const post = await postModel.create({
        caption: req.body.caption,
        imgUrl: req.body.imgUrl,
        user: decoded.id
    })

    res.status(201).json({
        message: "Post Created Successfully",
        post
    })
}

module.exports = {
    createPostController
}