const mongoose = require('mongoose')

const reelLikeSchema = new mongoose.Schema({
    user: {
        type: String,
        required: [true, "User is Required"]
    },
    reel: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "reels",
        required: [true, "Reel is required for creating a like"]
    }
}, {
    timestamps: true
})

reelLikeSchema.index({ user: 1, reel: 1 }, { unique: true })

const reelLikeModel = mongoose.model('reelLikes', reelLikeSchema);

module.exports = reelLikeModel