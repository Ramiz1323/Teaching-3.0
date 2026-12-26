const express = require("express");
const authRouter = require("./routes/auth.routes");
const postRouter = require("./routes/post.routes");
const userRouter = require("./routes/user.routes")
const reelRouter = require("./routes/reel.routes")
const cookieParser = require("cookie-parser")
const app = express();

app.use(cookieParser());
app.use(express.json());

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running"
    })
})

app.use("/api/auth", authRouter);
app.use("/api/posts", postRouter);
app.use("/api/users", userRouter);
app.use("/api/reels", reelRouter);

module.exports = app;