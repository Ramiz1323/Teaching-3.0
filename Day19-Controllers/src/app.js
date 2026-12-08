const express = require("express");
const authRouter = require("./routes/auth.routes");
const app = express();

app.use(express.json());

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