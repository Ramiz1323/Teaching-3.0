const express = require("express");
const app = express();
const imageRouter = require('./routes/image.routes.js')

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running"
    })
})

app.use("/api/", imageRouter);

module.exports = app;