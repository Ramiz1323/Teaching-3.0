const express = require("express");
const authRouter = require("./routes/auth.routes");
const cookieParser = require("cookie-parser")

const app = express();

app.use(express.json());
app.use(cookieParser());

// health
app.get("/api/health", (req, res)=>{
    res.status(200).json({
        success: true,
        message: "Backend is running"
    })
})

//Auth Routes
app.use("/api/auth", authRouter);

module.exports = app