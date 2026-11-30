const express = require("express");

const app = express();

// http://localhost:5000/health
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK"
    });
});

app.listen(5000, () => {
    console.log("Server is listening on http://localhost:5000");
});