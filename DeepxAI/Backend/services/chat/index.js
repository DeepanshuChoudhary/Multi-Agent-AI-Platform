import "dotenv/config";
import express from 'express';
import connectDB from "./config/db.js";
import routes from "./routes/chat.routes.js";

connectDB()

const app = express();
const port = process.env.PORT

app.use(express.json())
app.use("/", routes)

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Hello from Chat"
    })
})

app.listen(port, () => {
    console.log(`Server chat running on port ${port}`)
})