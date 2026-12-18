import "dotenv/config";
import express from 'express';
import connectDB from "./config/db.js";

const app = express();
const port = process.env.PORT

connectDB()

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Hello from Agent"
    })
})

app.listen(port, () => {
    console.log(`Agent running on port ${port}`)
})