const ImageKit = require("@imagekit/nodejs")
const { toFile } = require("@imagekit/nodejs");
const reelModel = require("../models/reel.model.js");
const reelLikeModel = require("../models/reelLike.model.js");

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function createReel(req, res) {
    if (!req.file) {
        return res.status(400).json({ message: "Video file is required for creating a reel." })
    }

    if (!req.body.caption) {
        return res.status(400).json({ message: "Caption is required for creating a reel." })
    }

    const file = await imagekit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer), 'reel'),
        fileName: "reel",
        folder: "Insta/Reels"
    })

    const createdReel = await reelModel.create({
        caption: req.body.caption,
        videoUrl: file.url,
        user: req.user.id
    })

    const reel = await reelModel.findById(createdReel._id).populate("user", "-password").lean();
    reel.isLiked = false;
    reel.likeCount = 0;

    res.status(201).json({
        message: "Reel created successfully",
        reel
    })
}

async function getAllReels(req, res){
    const reels = await Promise.all(
        (await reelModel.find().populate("user", "-password").sort({ _id: -1 }).lean()).map(
            async (reel) => {
                const isLiked = await reelLikeModel.findOne({
                    user: req.user.username,
                    reel: reel._id
                })
                reel.isLiked = Boolean(isLiked);
                reel.likeCount = await reelLikeModel.countDocuments({ reel: reel._id })
                return reel;
            }
        )
    )

    return res.status(200).json({
        message: "Reels fetched successfully",
        reels
    })
}

async function likeReel(req, res){

}

async function unlikeReel(req, res){

}

module.exports = {
    createReel,
    getAllReels,
    likeReel,
    unlikeReel
}