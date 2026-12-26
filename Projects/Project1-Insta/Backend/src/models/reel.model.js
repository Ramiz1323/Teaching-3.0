const mongoose = require("mongoose");

const reelSchema = new mongoose.Schema({
    caption:{
        type: String,
        required: [true, "Caption is required for creating a reel"]
    },
    videoUrl:{
        type:String,
        required: [true, "videoUrl is required for creating a reel"]
    },
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "User Id is required for creating a reel"]
    }
},{
    timestamps: true
})

const reelModel = mongoose.model('reels', reelSchema);

module.exports = reelModel;