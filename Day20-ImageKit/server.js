require('dotenv').config();
const app = require("./src/app.js");
const port = process.env.PORT;
const mongoose = require("mongoose");

async function connectToDB(){
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB")
    } catch (error) {
        console.error('Error connecting to MongoDB', error)
    }
}

connectToDB();

app.listen(port, ()=>{
    console.log(`Server is running on ${port}`)
})