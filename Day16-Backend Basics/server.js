const dotenv = require("dotenv");
dotenv.config();

const app = require("./src/app");
const port = process.env.PORT;

app.listen(port, ()=> { // 3. server start
    console.log(`Server is running on port ${port}`);
})