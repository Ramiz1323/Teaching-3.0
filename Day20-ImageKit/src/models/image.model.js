const mongoose = require("mongoose")

const imageSchema = new mongoose.Schema({
    caption: String,
    imgUrl: String
})

const imageModel = mongoose.model("images", imageSchema);

module.exports = imageModel;